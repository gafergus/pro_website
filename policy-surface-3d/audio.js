/* Cosmic Molecular Synth Audio Engine (Zero External Dependencies) */
(function () {
  var ctx = null;
  var muted = false;
  var droneOsc = null;
  var droneGain = null;

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
    }
    if (ctx.state === "suspended") ctx.resume();
    return ctx;
  }

  function startDrone() {
    var c = ensure();
    if (!c || droneOsc) return;
    droneOsc = c.createOscillator();
    var filt = c.createBiquadFilter();
    droneGain = c.createGain();
    droneOsc.type = "sine";
    droneOsc.frequency.value = 72;
    filt.type = "lowpass";
    filt.frequency.value = 160;
    droneGain.gain.value = muted ? 0 : 0.032;
    droneOsc.connect(filt);
    filt.connect(droneGain);
    droneGain.connect(c.destination);
    droneOsc.start();
  }

  function updateTension(klRatio) {
    if (!ctx || !droneOsc || !droneGain) return;
    var t = Math.min(1, Math.max(0, klRatio));
    droneOsc.frequency.setTargetAtTime(68 + t * 95, ctx.currentTime, 0.08);
    droneGain.gain.setTargetAtTime(muted ? 0 : 0.028 + t * 0.038, ctx.currentTime, 0.08);
  }

  function playChime(freq) {
    if (muted) return;
    var c = ensure();
    if (!c) return;
    var now = c.currentTime;
    [freq || 587.33, (freq || 587.33) * 1.5].forEach(function (f, i) {
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = "sine";
      o.frequency.setValueAtTime(f, now + i * 0.06);
      g.gain.setValueAtTime(0.11, now + i * 0.06);
      g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
      o.connect(g);
      g.connect(c.destination);
      o.start(now + i * 0.06);
      o.stop(now + i * 0.06 + 0.38);
    });
  }

  function playPulse() {
    if (muted) return;
    var c = ensure();
    if (!c) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = "triangle";
    o.frequency.setValueAtTime(240, now);
    o.frequency.exponentialRampToValueAtTime(620, now + 0.14);
    g.gain.setValueAtTime(0.1, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + 0.16);
  }

  function playClip() {
    if (muted) return;
    var c = ensure();
    if (!c) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = "square";
    o.frequency.setValueAtTime(360, now);
    o.frequency.setValueAtTime(220, now + 0.05);
    g.gain.setValueAtTime(0.08, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + 0.17);
  }

  function playSnap() {
    if (muted) return;
    var c = ensure();
    if (!c) return;
    var now = c.currentTime;
    var o = c.createOscillator();
    var g = c.createGain();
    o.type = "sawtooth";
    o.frequency.setValueAtTime(210, now);
    o.frequency.exponentialRampToValueAtTime(48, now + 0.36);
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.38);
    o.connect(g);
    g.connect(c.destination);
    o.start(now);
    o.stop(now + 0.4);
  }

  function toggleMute() {
    muted = !muted;
    if (droneGain && ctx) droneGain.gain.setTargetAtTime(muted ? 0 : 0.03, ctx.currentTime, 0.05);
    return muted;
  }

  window.COSMIC_SFX = {
    startDrone: startDrone,
    updateTension: updateTension,
    playChime: playChime,
    playPulse: playPulse,
    playClip: playClip,
    playSnap: playSnap,
    toggleMute: toggleMute
  };
})();
