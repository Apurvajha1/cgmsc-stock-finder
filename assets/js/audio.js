(function (global) {
  "use strict";

  var CGMSC = global.CGMSC = global.CGMSC || {};

  var ctx = null;
  var enabled = false;

  function ensureContext() {
    if (!enabled) return null;
    try {
      if (!ctx) {
        var AudioCtx = global.AudioContext || global.webkitAudioContext;
        if (!AudioCtx) return null;
        ctx = new AudioCtx();
      }
      if (ctx.state === "suspended") {
        ctx.resume().catch(function () {});
      }
      return ctx;
    } catch (e) {
      return null;
    }
  }

  function playTone(freq, durationSec, type, gainPeak) {
    var audioCtx = ensureContext();
    if (!audioCtx) return;
    try {
      var now = audioCtx.currentTime;
      var osc = audioCtx.createOscillator();
      var gain = audioCtx.createGain();
      osc.type = type || "square";
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak || 0.04, now + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now);
      osc.stop(now + durationSec + 0.01);
    } catch (e) {
      // Fail silently on restricted devices
    }
  }

  CGMSC.Audio = {
    isEnabled: function () {
      return enabled;
    },
    setEnabled: function (val) {
      enabled = Boolean(val);
      if (enabled) {
        ensureContext();
        this.chime();
      }
      return enabled;
    },
    toggle: function () {
      return this.setEnabled(!enabled);
    },
    click: function () {
      playTone(620, 0.035, "square", 0.03);
    },
    tab: function () {
      playTone(440, 0.05, "triangle", 0.04);
    },
    chime: function () {
      playTone(523.25, 0.07, "sine", 0.045);
      setTimeout(function () {
        playTone(659.25, 0.09, "sine", 0.04);
      }, 60);
    },
    alert: function () {
      playTone(300, 0.08, "sawtooth", 0.03);
    }
  };
})(window);
