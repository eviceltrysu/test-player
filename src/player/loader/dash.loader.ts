import type { MediaPlayerClass } from "dashjs";
import type { ILoader } from "./interface.loader";

export class DashLoader implements ILoader {
  private _dash?: MediaPlayerClass;

  public load(playerNode: HTMLVideoElement, url: string) {
    if (!window.dashjs) throw new Error("Ошибка загрузки видео");

    this._dash = window.dashjs.MediaPlayer().create();
    this._dash.on("error", () => console.log("Ошибка загрузки видео"));
    this._dash.initialize(playerNode, url, false);
  }

  public destroy() {
    if (!this._dash) return;

    this._dash.reset();
    this._dash = undefined;
  }
}
