import { DashLoader } from "./dash.loader";
import { HlsLoader } from "./hls.loader";
import type { ILoader } from "./interface.loader";
import { Mp4Loader } from "./mp4.loader";

class LoaderFactory {
  public create(url: string): ILoader {
    if (url.endsWith(".mp4")) return new Mp4Loader();
    if (url.endsWith(".m3u8")) return new HlsLoader();
    if (url.endsWith(".mpd")) return new DashLoader();

    throw new Error("Неизвестный формат видео");
  }
}

export const loaderFactory = new LoaderFactory();
