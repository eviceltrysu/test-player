import type { ILoader } from "./interface.loader";

export class Mp4Loader implements ILoader {
  public load(playerNode: HTMLVideoElement, url: string) {
    playerNode.src = url;
  }

  public destroy() {}
}
