import type * as DashJS from "dashjs";
import type Hls from "hls.js";

declare global {
  interface Window {
    dashjs?: typeof DashJS;
    Hls?: typeof Hls;
  }
}
