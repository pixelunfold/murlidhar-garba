/**
 * Murlidhar Classical Indian Flute (Bansuri) Synthesizer
 * Synthesizes a tranquil, sacred flute melody matching the "Murlidhar" Lord Krishna theme.
 * Completely lightweight, zero asset dependencies, and fully interactive.
 */
class FluteAudioEngine {
  constructor() {
    this.ctx = null;
    this.isPlaying = false;
    this.timerId = null;
    this.melodyIndex = 0;
    this.activeNodes = [];
    this.listeners = [];

    // Classical Raga Bhupali (Pentatonic Majestic Scale: C4, D4, E4, G4, A4, C5)
    this.scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    
    // Serene pre-composed loop that mimics a traditional soulful bansuri call
    this.melodyPattern = [
      { noteIdx: 2, duration: 1.5, expression: 0.7 }, // E4
      { noteIdx: 3, duration: 1.5, expression: 0.8 }, // G4
      { noteIdx: 4, duration: 2.0, expression: 0.9 }, // A4
      { noteIdx: 3, duration: 1.0, expression: 0.6 }, // G4
      { noteIdx: 2, duration: 1.5, expression: 0.7 }, // E4
      { noteIdx: 1, duration: 1.5, expression: 0.6 }, // D4
      { noteIdx: 0, duration: 2.5, expression: 0.8 }, // C4
      { noteIdx: -1, duration: 1.0, expression: 0.0 }, // Pause/Breath
      { noteIdx: 3, duration: 1.5, expression: 0.8 }, // G4
      { noteIdx: 4, duration: 1.5, expression: 0.9 }, // A4
      { noteIdx: 5, duration: 2.5, expression: 1.0 }, // C5 (high)
      { noteIdx: 4, duration: 1.5, expression: 0.8 }, // A4
      { noteIdx: 3, duration: 1.5, expression: 0.7 }, // G4
      { noteIdx: 2, duration: 1.5, expression: 0.6 }, // E4
      { noteIdx: 1, duration: 2.5, expression: 0.7 }, // D4
      { noteIdx: -1, duration: 1.0, expression: 0.0 }, // Pause/Breath
    ];
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggle() {
    this.init();
    if (this.isPlaying) {
      this.stop();
    } else {
      this.start();
    }
    return this.isPlaying;
  }

  registerListener(callback) {
    this.listeners.push(callback);
    return () => {
      this.listeners = this.listeners.filter(l => l !== callback);
    };
  }

  /**
   * Sound of actual high-quality seasoned hard-wood Dandiya clash.
   * Short, snappy, organic, and clean with absolutely no synthesizer noise.
   */
  playClashSound() {
    this.init();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;

    // Hardwood block impact has a tight fundamental frequency around 1100Hz and a fast decaying high-frequency ring
    const osc1 = this.ctx.createOscillator();
    const gain1 = this.ctx.createGain();

    osc1.type = 'triangle';
    osc1.frequency.setValueAtTime(1050, now);
    osc1.frequency.exponentialRampToValueAtTime(700, now + 0.05);

    gain1.gain.setValueAtTime(0.32, now);
    gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

    // Subtle resonance of seasoned timber
    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(1600, now);
    gain2.gain.setValueAtTime(0.08, now);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc1.connect(gain1);
    gain1.connect(this.ctx.destination);

    osc2.connect(gain2);
    gain2.connect(this.ctx.destination);

    osc1.start(now);
    osc2.start(now);

    osc1.stop(now + 0.1);
    osc2.stop(now + 0.15);
  }

  /**
   * Synthesizes a realistic, beautiful classical Indian Flute (Bansuri) note with breath characteristics
   */
  playFluteNote(freq, duration, expression) {
    if (!this.ctx || freq <= 0) return;

    const now = this.ctx.currentTime;
    
    // Waveform: A gentle combination of Sine (80%) and Triangle (20%) to create a woody, warm texture
    const sineOsc = this.ctx.createOscillator();
    const triOsc = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    
    sineOsc.type = 'sine';
    sineOsc.frequency.setValueAtTime(freq, now);
    
    triOsc.type = 'triangle';
    triOsc.frequency.setValueAtTime(freq, now);

    // Warmth: Slight vibrato (LFO pitches-modulation) to mimic the artist's gentle finger rocking
    const lfo = this.ctx.createOscillator();
    const lfoGain = this.ctx.createGain();
    lfo.frequency.value = 5.2; // 5.2Hz human vibrato frequency
    lfoGain.gain.value = freq * 0.007; // Very subtle pitch change
    
    lfo.connect(lfoGain);
    lfoGain.connect(sineOsc.frequency);
    lfoGain.connect(triOsc.frequency);

    // Breath / Air Blowing components using synthesized white noise
    let noiseFilterGainNode = null;
    let noiseSource = null;
    try {
      const bufferSize = this.ctx.sampleRate * 1.5;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(freq * 1.8, now); // Breath noise follows the note frequency
      bandpass.Q.setValueAtTime(4.0, now);

      noiseFilterGainNode = this.ctx.createGain();
      // Very soft, barely audible whisper of air
      noiseFilterGainNode.gain.setValueAtTime(0.015 * expression, now);
      noiseFilterGainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      noiseSource.connect(bandpass);
      bandpass.connect(noiseFilterGainNode);
      noiseFilterGainNode.connect(this.ctx.destination);
    } catch (e) {
      console.warn('Noise synthesis not supported in this container environment', e);
    }

    // Mix pure sine and triangle to create the sweet organic wooden flute sound
    const sineGain = this.ctx.createGain();
    const triGain = this.ctx.createGain();
    sineGain.gain.value = 0.85;
    triGain.gain.value = 0.15;

    sineOsc.connect(sineGain);
    triOsc.connect(triGain);

    sineGain.connect(gainNode);
    triGain.connect(gainNode);

    // Envelope: Long Attack and Smooth Decay to simulate elegant breathing
    const attack = 0.25;
    const release = 0.35;
    gainNode.gain.setValueAtTime(0, now);
    gainNode.gain.linearRampToValueAtTime(0.08 * expression, now + attack);
    gainNode.gain.setValueAtTime(0.08 * expression, now + duration - release);
    gainNode.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    // Very soft classical echo (Delay) effect to make it sound like it's played in a sacred hall
    const delay = this.ctx.createDelay();
    delay.delayTime.value = 0.38; // 380ms delay
    
    const delayGain = this.ctx.createGain();
    delayGain.gain.value = 0.28; // Subtle feedback

    gainNode.connect(this.ctx.destination);
    gainNode.connect(delay);
    delay.connect(delayGain);
    delayGain.connect(delay);
    delayGain.connect(this.ctx.destination);

    // Start all nodes
    lfo.start(now);
    sineOsc.start(now);
    triOsc.start(now);
    if (noiseSource) noiseSource.start(now);

    lfo.stop(now + duration + 0.2);
    sineOsc.stop(now + duration + 0.2);
    triOsc.stop(now + duration + 0.2);
    if (noiseSource) noiseSource.stop(now + duration + 0.2);

    this.activeNodes.push({ lfo, sineOsc, triOsc, noiseSource, gainNode, delayGain });
  }

  start() {
    this.isPlaying = true;
    this.melodyIndex = 0;
    
    this.listeners.forEach(l => l(true));
    
    const playNext = () => {
      if (!this.isPlaying) return;

      const pattern = this.melodyPattern[this.melodyIndex];
      const freq = pattern.noteIdx >= 0 ? this.scale[pattern.noteIdx] : 0;
      const duration = pattern.duration;
      const expression = pattern.expression;

      if (freq > 0) {
        this.playFluteNote(freq, duration, expression);
      }

      this.melodyIndex = (this.melodyIndex + 1) % this.melodyPattern.length;
      
      // Schedule next note with a tiny overlap for seamless slurring (legato technique)
      this.timerId = setTimeout(playNext, (duration - 0.08) * 1000);
    };

    playNext();
  }

  stop() {
    this.isPlaying = false;
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
    
    this.listeners.forEach(l => l(false));

    // Fade out active sound nodes smoothly, avoiding clicks
    this.activeNodes.forEach(node => {
      try {
        const now = this.ctx ? this.ctx.currentTime : 0;
        if (now) {
          node.gainNode.gain.cancelScheduledValues(now);
          node.gainNode.gain.setValueAtTime(node.gainNode.gain.value, now);
          node.gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
        }
      } catch (e) {
        // Safe bypass
      }
    });

    this.activeNodes = [];
  }

  getIsPlaying() {
    return this.isPlaying;
  }
}

export const audioEngine = new FluteAudioEngine();
