import { getNamePlayer } from "./createPlayer.js";

export function addSolveTime(player, seconds) {
  const singlatime = seconds;
  player.time.push(singlatime);
  return player
}

// console.log(addSolveTime(getNamePlayer(),340))