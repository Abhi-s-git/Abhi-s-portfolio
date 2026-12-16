class AmbientAudio {
  private audio: HTMLAudioElement | null = null;

  private initialize() {
    if (this.audio) return;

    if (typeof window === "undefined") return;

    this.audio = new Audio("/audio/interstellar.mp3");

    this.audio.loop = true;

    this.audio.volume = 0.25;

    this.audio.preload = "auto";
  }

  async play(volume = 0.25) {
    this.initialize();

    if (!this.audio) return;

    this.audio.volume = Math.max(
      0,
      Math.min(1, volume)
    );

    await this.audio.play();
  }

  pause() {
    if (!this.audio) return;

    this.audio.pause();
  }

  setVolume(volume: number) {
    if (!this.audio) return;

    this.audio.volume = Math.max(
      0,
      Math.min(1, volume)
    );
  }

  dispose() {
    if (!this.audio) return;

    this.audio.pause();

    this.audio.currentTime = 0;

    this.audio.removeAttribute("src");

    this.audio.load();

    this.audio = null;
  }
}

export const ambientAudio = new AmbientAudio();