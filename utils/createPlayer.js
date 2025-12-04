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









