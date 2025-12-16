import { Player } from "./player";

const VIDEO_PLAYER = document.querySelector("video");

if (!VIDEO_PLAYER) throw new Error("Плеер не найден");

const SELECT = document.querySelector("select");

if (!SELECT) throw new Error("Выпадающий список не найден");

const player = new Player(VIDEO_PLAYER);

SELECT.addEventListener("change", () => {
  const url = SELECT.value;
  if (url) player.load(url);
});
