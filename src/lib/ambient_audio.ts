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

    // Prevent restarting audio that is already playing.
    if (!this.audio.paused) return;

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
    // Preserve audio playback during page navigation.
    // Do not pause, reset or destroy the audio instance.
  }
}

export const ambientAudio = new AmbientAudio();