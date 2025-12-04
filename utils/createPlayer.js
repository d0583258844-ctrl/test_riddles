import input from "analiza-sync";

function getNamePlayer() {
  const inputname = input("enter your name: ");
  return createObjectPlayer(inputname)
}



function createObjectPlayer(name) {
    const op = {
        playername : name,
        time : []
    }    
    return op
}









