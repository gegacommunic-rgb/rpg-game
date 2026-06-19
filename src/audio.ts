export class AudioEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private ambientSources: AudioScheduledSourceNode[] = [];
  private ambientIntervals: number[] = [];
  private currentBiome: string | null = null;

  private init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  stopAmbient() {
    this.ambientSources.forEach(source => {
      try { source.stop(); } catch (e) {}
    });
    this.ambientSources = [];
    this.ambientIntervals.forEach(clearInterval);
    this.ambientIntervals = [];
    if (this.ambientGain) {
      this.ambientGain.disconnect();
      this.ambientGain = null;
    }
  }

  playAmbient(biome: string) {
    if (this.currentBiome === biome) return;
    this.init();
    if (!this.ctx) return;
    
    this.stopAmbient();
    this.currentBiome = biome;
    this.ambientGain = this.ctx.createGain();
    this.ambientGain.connect(this.ctx.destination);
    
    if (biome === 'Desert' || biome === 'RedSands' || biome === 'Ice') {
      // Wind sound using filtered noise
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      
      if (biome === 'Ice') {
        filter.frequency.value = 800; // Howling wind
        this.ambientGain.gain.value = 0.08;
      } else {
        filter.frequency.value = 400; // Deep wind
        this.ambientGain.gain.value = 0.15;
      }

      // Sweep filter
      const sweep = () => {
        if (!this.ctx) return;
        const now = this.ctx.currentTime;
        const target = biome === 'Ice' ? 600 + Math.random() * 600 : 200 + Math.random() * 400;
        filter.frequency.exponentialRampToValueAtTime(target, now + 2 + Math.random() * 2);
      };
      sweep();
      this.ambientIntervals.push(window.setInterval(sweep, 3000));
      
      noise.connect(filter);
      filter.connect(this.ambientGain);
      noise.start();
      this.ambientSources.push(noise);
    } 
    else if (biome === 'Forest' || biome === 'DarkForest') {
      // Crickets
      this.ambientGain.gain.value = 0.05;
      
      const playCricket = () => {
        if (!this.ctx || !this.ambientGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'square';
        osc.frequency.value = 4000 + Math.random() * 500;
        
        gain.gain.setValueAtTime(0, this.ctx.currentTime);
        gain.gain.linearRampToValueAtTime(0.1, this.ctx.currentTime + 0.01);
        gain.gain.linearRampToValueAtTime(0, this.ctx.currentTime + 0.05);
        
        osc.connect(gain);
        gain.connect(this.ambientGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.05);
        this.ambientSources.push(osc);
      };
      
      this.ambientIntervals.push(window.setInterval(() => {
        if (Math.random() > 0.5) {
          playCricket();
          setTimeout(playCricket, 60);
          setTimeout(playCricket, 120);
        }
      }, 800));
    }
    else if (biome === 'Mines') {
      // Dripping water & low rumble
      this.ambientGain.gain.value = 0.3;
      
      const playDrop = () => {
        if (!this.ctx || !this.ambientGain) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(800 + Math.random() * 400, this.ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200 + Math.random() * 800, this.ctx.currentTime + 0.05);
        
        gain.gain.setValueAtTime(0.5, this.ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
        
        osc.connect(gain);
        gain.connect(this.ambientGain);
        osc.start();
        osc.stop(this.ctx.currentTime + 0.1);
        this.ambientSources.push(osc);
      };

      this.ambientIntervals.push(window.setInterval(() => {
        if (Math.random() > 0.3) playDrop();
      }, 1500));

      const osc = this.ctx.createOscillator();
      const rumbleGain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = 60;
      rumbleGain.gain.value = 0.2;
      osc.connect(rumbleGain);
      rumbleGain.connect(this.ambientGain);
      osc.start();
      this.ambientSources.push(osc);
    }
    else if (biome === 'Castle') {
      // Drone
      this.ambientGain.gain.value = 0.1;
      const osc1 = this.ctx.createOscillator();
      const osc2 = this.ctx.createOscillator();
      osc1.type = 'sawtooth';
      osc2.type = 'sine';
      osc1.frequency.value = 110;
      osc2.frequency.value = 112; // slight detune
      
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 300;

      osc1.connect(filter);
      osc2.connect(filter);
      filter.connect(this.ambientGain);
      
      osc1.start();
      osc2.start();
      this.ambientSources.push(osc1, osc2);
    }
  }

  playStep() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(150, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(50, this.ctx.currentTime + 0.05);
    
    gain.gain.setValueAtTime(0.1, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.05);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.05);
  }

  playHitEnemy() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'square';
    osc.frequency.setValueAtTime(300, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(100, this.ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }

  playTakeDamage() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(40, this.ctx.currentTime + 0.2);
    
    gain.gain.setValueAtTime(0.4, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.2);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  playPickup() {
    this.init();
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(1200, this.ctx.currentTime + 0.1);
    
    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start();
    osc.stop(this.ctx.currentTime + 0.1);
  }
}

export const audio = new AudioEngine();
