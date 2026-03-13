let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnText = document.querySelector("#turn");

let xScoreText = document.querySelector("#x-score");
let oScoreText = document.querySelector("#o-score");
let drawScoreText = document.querySelector("#draw-score");

let turnO = true;
let count = 0;

let xScore = 0;
let oScore = 0;
let drawScore = 0;

const winPatterns = [
[0,1,2],
[0,3,6],
[0,4,8],
[1,4,7],
[2,5,8],
[2,4,6],
[3,4,5],
[6,7,8],
];

boxes.forEach((box)=>{
box.addEventListener("click",()=>{

if(turnO){
box.innerText="O";
turnO=false;
turnText.innerText="Turn : X";
}else{
box.innerText="X";
turnO=true;
turnText.innerText="Turn : O";
}

box.disabled=true;
count++;

let winner=checkWinner();

if(count===9 && !winner){
gameDraw();
}

});
});

const gameDraw = ()=>{
msg.innerText="Game was a Draw";
msgContainer.classList.remove("hide");

drawScore++;
drawScoreText.innerText=drawScore;

disableBoxes();
};

const resetGame = ()=>{
turnO=true;
count=0;
turnText.innerText="Turn : O";
enableBoxes();
msgContainer.classList.add("hide");
};

const disableBoxes = ()=>{
for(let box of boxes){
box.disabled=true;
}
};

const enableBoxes = ()=>{
for(let box of boxes){
box.disabled=false;
box.innerText="";
box.style.backgroundColor="#ffffc7";
}
};

const showWinner = (winner)=>{
msg.innerText=`Congratulations, Winner is ${winner}`;
msgContainer.classList.remove("hide");

if(winner==="X"){
xScore++;
xScoreText.innerText=xScore;
}else{
oScore++;
oScoreText.innerText=oScore;
}

disableBoxes();
};

const checkWinner = ()=>{
for(let pattern of winPatterns){

let pos1 = boxes[pattern[0]].innerText;
let pos2 = boxes[pattern[1]].innerText;
let pos3 = boxes[pattern[2]].innerText;

if(pos1!=="" && pos2!=="" && pos3!==""){
if(pos1===pos2 && pos2===pos3){

boxes[pattern[0]].style.backgroundColor="lightgreen";
boxes[pattern[1]].style.backgroundColor="lightgreen";
boxes[pattern[2]].style.backgroundColor="lightgreen";

showWinner(pos1);
return true;
}
}
}

return false;
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);