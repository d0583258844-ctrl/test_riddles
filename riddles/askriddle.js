import input from "analiza-sync";
import { riddles } from "./allR.js";

let ridlleObjj = riddles;
function askRiddle(ridlleObj) {
  let work = true;
  while (work) {
    console.log("chose one of the riddle\n");
    for (let i = 0; i < ridlleObj.length; i++) {
      console.log(
        `${i}`,
        ridlleObj[i].name,
        "\n",
        ridlleObj[i].taskDescription,
        "\n",
        "------------------------"
      );
    }
    const inputChoice = input(
      "enter your choice by the number in the start of the line: "
    );
    for (let i = 0; i < ridlleObj.length; i++) {
        if (inputChoice === ridlleObj[i].name) {
          console.log(ridlleObj[i].choices);
          work = false;
        }
        if (inputChoice === ridlleObj[i].taskDescription) {
          console.log(ridlleObj[i].choices);
          work = false;
        }
      
      const secondinput = input("enter your choice: ");
      return;
    }
  }
}

askRiddle(ridlleObjj);
