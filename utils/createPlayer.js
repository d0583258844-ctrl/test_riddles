import input from "analiza-sync";

export function getNamePlayer() {
  const inputname = input("enter your name: ");
  return createObjectPlayer(inputname)
}



export function createObjectPlayer(name) {
    const op = {
        playername : name,
        time : []
    }    
    return op
  }
// console.log(getNamePlayer())

// export function addPlayerToArray(op) {
//   const arr_of_players = []
//   if(arr_of_players.length ===0){
//     arr_of_players.push(op)
//     return arr_of_players
//    };
//   for (let i = 0; i < arr_of_players.length; i++) {
//     if (op.name === arr_of_players[i].name){
//     break
//     };
//     arr_of_players.push(op)
//     return arr_of_players
//   }
// }







