import type { ILoader } from "./interface.loader";
import type Hls from "hls.js";

export class HlsLoader implements ILoader {
  private _hls?: Hls;

  public load(playerNode: HTMLVideoElement, url: string) {
    if (!window.Hls) throw new Error("Ошибка загрузки видео");

    this._hls = new window.Hls();
    this._hls.loadSource(url);
    this._hls.attachMedia(playerNode);
  }

  public destroy() {
    if (!this._hls) return;

    this._hls.destroy();
    this._hls = undefined;
  }
}
