class SoundManager {
  constructor() {
    this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    this.master = this.ctx.createGain();
    this.master.connect(this.ctx.destination);
    this.buffers = {};
    this.playing = {};

    const unlock = () => {
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      // Keep listeners active instead of removing them immediately
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
  }

  async load(name, url) {
    try {
      const data = await (await fetch(url)).arrayBuffer();
      this.buffers[name] = await this.ctx.decodeAudioData(data);
    } catch (e) {
      console.warn(`Failed to load sound: ${name}`, e);
    }
  }

  play(name, { volume = 1, loop = false, fadeIn = 0 } = {}) {
    const buffer = this.buffers[name];
    
    // If the browser suspended the audio, try to resume it
    if (this.ctx.state === "suspended") {
        this.ctx.resume();
    }

    // If buffer isn't loaded yet, or context is still suspended, return false
    if (!buffer || this.ctx.state !== "running") {
        return false;
    }

    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = loop;

    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;
    gain.gain.setValueAtTime(fadeIn ? 0 : volume, now);
    if (fadeIn) gain.gain.linearRampToValueAtTime(volume, now + fadeIn);

    src.connect(gain).connect(this.master);
    src.start();

    this.playing[name] = { src, gain };
    src.onended = () => {
      if (this.playing[name]?.src === src) delete this.playing[name];
    };
    return true;
  }

  stop(name, fadeOut = 0.4) {
    const p = this.playing[name];
    if (!p) return;
    const now = this.ctx.currentTime;
    p.gain.gain.cancelScheduledValues(now);
    p.gain.gain.setValueAtTime(p.gain.gain.value, now);
    p.gain.gain.linearRampToValueAtTime(0, now + fadeOut);
    p.src.stop(now + fadeOut);
    delete this.playing[name];
  }
}

export const sounds = new SoundManager();