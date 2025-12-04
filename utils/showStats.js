export const showStats = (player) => {
  const time = player.time;
  let sum = 0;
  time.forEach((t) => {
    sum += t;
  });
  const avg = sum / time.length;
  console.log(
    `\n Stats for player ${player.playername} \n Total: ${sum}\n Avg: ${avg}`
  );
};

