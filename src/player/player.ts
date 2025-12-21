import { Buffer } from "./buffer";
import { EPlayerState } from "./consts";
import { loaderFactory, type ILoader } from "./loader";

export class Player {
  private _state: EPlayerState = EPlayerState.IDLE;
  private _loader?: ILoader;
  private _isSeeking = false;
  private _previousState?: EPlayerState;

  private readonly _buffer: Buffer;

  constructor(private readonly _playerNode: HTMLVideoElement) {
    this._buffer = new Buffer(
      () => this.setState(EPlayerState.BUFFERING),
      (time) => {
        console.log(`Буферизация ${time}мс...`);
        this.setState(EPlayerState.PLAYING);
      },
    );

    this._playerNode.addEventListener("loadstart", () =>
      this.setState(EPlayerState.LOADING),
    );

    this._playerNode.addEventListener("canplay", () =>
      this.setState(EPlayerState.READY),
    );

    this._playerNode.addEventListener("play", () =>
      this.setState(EPlayerState.PLAYING),
    );

    this._playerNode.addEventListener(
      "pause",
      () => !this._playerNode.ended && this.setState(EPlayerState.PAUSED),
    );

    this._playerNode.addEventListener("seeking", () => {
      if (this._isSeeking || this._state === EPlayerState.LOADING) return;

      this._isSeeking = true;
      this._previousState = this._state;
      this.setState(EPlayerState.SEEKING);
    });

    this._playerNode.addEventListener("seeked", () => {
      if (!this._isSeeking) return;

      this._isSeeking = false;

      if (!this._previousState || this._previousState === EPlayerState.SEEKING)
        return;

      this.setState(this._previousState);
    });

    this._playerNode.addEventListener("waiting", () =>
      this._buffer.handleWaiting(),
    );

    this._playerNode.addEventListener("playing", () =>
      this._buffer.handlePlaying(),
    );

    this._playerNode.addEventListener("ended", () =>
      this.setState(EPlayerState.ENDED),
    );

    this._playerNode.addEventListener("error", () => {
      console.log("Ошибка загрузки видео");
    });
  }

  private setState(state: EPlayerState) {
    if (this._state === state) return;

    console.log(`${this._state} изменилось на ${state}`);
    this._state = state;
  }

  public load(url: string) {
    this.reset();

    this._loader = loaderFactory.create(url);
    this._loader.load(this._playerNode, url);

    this._playerNode.play().catch(() => {});
  }

  private reset() {
    this._loader?.destroy();
    this._loader = undefined;

    this._buffer.reset();
    this._isSeeking = false;
    this._previousState = undefined;
    this.setState(EPlayerState.IDLE);

    this._playerNode.pause();
    this._playerNode.removeAttribute("src");
    this._playerNode.load();
  }
}
