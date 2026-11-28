export type SoundType = 'click' | 'correct' | 'wrong' | 'jump' | 'win' | 'chest';

type Tone = { frequency: number; start: number; duration: number; wave?: OscillatorType; slideTo?: number };

const SOUNDS: Record<SoundType, Tone[]> = {
  click: [{ frequency: 620, start: 0, duration: 0.07, wave: 'sine' }],
  correct: [
    { frequency: 523, start: 0, duration: 0.12, wave: 'sine' },
    { frequency: 659, start: 0.1, duration: 0.12, wave: 'sine' },
    { frequency: 784, start: 0.2, duration: 0.18, wave: 'sine' },
  ],
  wrong: [
    { frequency: 330, start: 0, duration: 0.14, wave: 'sine' },
    { frequency: 280, start: 0.13, duration: 0.18, wave: 'sine' },
  ],
  jump: [{ frequency: 320, start: 0, duration: 0.22, wave: 'sine', slideTo: 660 }],
  win: [
    { frequency: 523, start: 0, duration: 0.14, wave: 'triangle' },
    { frequency: 659, start: 0.13, duration: 0.14, wave: 'triangle' },
    { frequency: 784, start: 0.26, duration: 0.14, wave: 'triangle' },
    { frequency: 1047, start: 0.39, duration: 0.3, wave: 'triangle' },
  ],
  chest: [
    { frequency: 440, start: 0, duration: 0.35, wave: 'triangle' },
    { frequency: 554, start: 0.05, duration: 0.35, wave: 'triangle' },
    { frequency: 659, start: 0.1, duration: 0.4, wave: 'triangle' },
  ],
};

export class AudioSystem {
  private context: AudioContext | null = null;
  private enabled = true;

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  unlock(): void {
    if (!this.enabled) return;
    try {
      if (!this.context) {
        const Constructor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
        if (!Constructor) return;
        this.context = new Constructor();
      }
      if (this.context.state === 'suspended') void this.context.resume();
    } catch {
      this.context = null;
    }
  }

  play(type: SoundType): void {
    if (!this.enabled) return;
    this.unlock();
    const context = this.context;
    if (!context) return;

    try {
      for (const tone of SOUNDS[type]) {
        const oscillator = context.createOscillator();
        const gain = context.createGain();
        oscillator.type = tone.wave ?? 'sine';
        const startAt = context.currentTime + tone.start;
        oscillator.frequency.setValueAtTime(tone.frequency, startAt);
        if (tone.slideTo) {
          oscillator.frequency.linearRampToValueAtTime(tone.slideTo, startAt + tone.duration);
        }
        gain.gain.setValueAtTime(0.0001, startAt);
        gain.gain.exponentialRampToValueAtTime(0.14, startAt + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, startAt + tone.duration);
        oscillator.connect(gain).connect(context.destination);
        oscillator.start(startAt);
        oscillator.stop(startAt + tone.duration + 0.02);
      }
    } catch {
      // 音效失败不影响游戏
    }
  }
}
