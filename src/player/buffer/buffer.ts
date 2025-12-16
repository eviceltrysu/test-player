export class Buffer {
  private _bufferingStart?: number;
  private _isBuffering = false;

  constructor(
    private readonly onStart: () => void,
    private readonly onEnd: (time: number) => void,
  ) {}

  public handleWaiting() {
    if (this._isBuffering) return;

    this._isBuffering = true;
    this._bufferingStart = performance.now();

    this.onStart();
  }

  public handlePlaying() {
    if (!this._isBuffering || this._bufferingStart === undefined) return;

    const duration = performance.now() - this._bufferingStart;

    this._bufferingStart = undefined;
    this._isBuffering = false;

    this.onEnd(Math.round(duration));
  }

  public reset() {
    this._bufferingStart = undefined;
    this._isBuffering = false;
  }
}
