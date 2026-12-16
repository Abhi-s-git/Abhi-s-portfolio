class AmbientAudio {
  private context: AudioContext | null = null;

  private masterGain: GainNode | null = null;

  private oscillators: OscillatorNode[] = [];

  private playing = false;

  private initialize() {
    if (this.context) return;

    this.context = new AudioContext();

    const context = this.context;

    this.masterGain = context.createGain();

    this.masterGain.gain.value = 0;

    const filter = context.createBiquadFilter();

    filter.type = "lowpass";

    filter.frequency.value = 450;

    filter.Q.value = 0.5;

    this.masterGain.connect(filter);

    filter.connect(context.destination);

    // Deep atmospheric frequencies
    const frequencies = [
      55,
      82.41,
      110,
      164.81,
    ];

    frequencies.forEach((frequency, index) => {
      const oscillator =
        context.createOscillator();

      const gain = context.createGain();

      oscillator.type = "sine";

      oscillator.frequency.value = frequency;

      oscillator.detune.value =
        index % 2 === 0 ? -3 : 3;

      gain.gain.value =
        0.12 / (index + 1);

      oscillator.connect(gain);

      gain.connect(this.masterGain!);

      oscillator.start();

      this.oscillators.push(oscillator);
    });
  }

  async play(volume = 0.25) {
    this.initialize();

    if (!this.context || !this.masterGain) {
      return;
    }

    await this.context.resume();

    this.playing = true;

    const now = this.context.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);

    this.masterGain.gain.setTargetAtTime(
      volume,
      now,
      0.5
    );
  }

  pause() {
    if (!this.context || !this.masterGain) {
      return;
    }

    this.playing = false;

    const now = this.context.currentTime;

    this.masterGain.gain.cancelScheduledValues(now);

    this.masterGain.gain.setTargetAtTime(
      0,
      now,
      0.3
    );
  }

  setVolume(volume: number) {
    if (
      !this.context ||
      !this.masterGain ||
      !this.playing
    ) {
      return;
    }

    this.masterGain.gain.setTargetAtTime(
      Math.max(0, Math.min(1, volume)),
      this.context.currentTime,
      0.2
    );
  }

  dispose() {
    this.oscillators.forEach((oscillator) => {
      oscillator.stop();

      oscillator.disconnect();
    });

    this.oscillators = [];

    this.masterGain?.disconnect();

    if (this.context) {
      void this.context.close();
    }

    this.context = null;

    this.masterGain = null;

    this.playing = false;
  }
}

export const ambientAudio = new AmbientAudio();