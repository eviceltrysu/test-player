export interface ILoader {
  load: (playerNode: HTMLVideoElement, url: string) => void;
  destroy: () => void;
}
