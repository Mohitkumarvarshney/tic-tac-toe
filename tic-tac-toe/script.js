let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#resetBtn");
let newBtn=document.querySelector("#newB");
let msgCont=document.querySelector(".msg-cont");
let msg=document.querySelector("#msg");
let turnO=true;
let Winpatterns=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgCont.classList.add("hide");

}
const disableBoxes=()=>{
    boxes.forEach((box)=>{
        box.disabled=true;
    });
}
const enableBoxes=()=>{
    boxes.forEach((box)=>{
        box.disabled=false;
        box.innerText="";
    });
}
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        if(turnO){
            box.innerText="O";
            box.style.color="#62b4d1";
            turnO=false;
        }
        else{
            box.innerText="X";
            box.style.color="#d65151";
            turnO=true;
        }
        box.disabled=true;
        checkWinner();
    });
});
const showWinner=(winner)=>{
    msgCont.classList.remove("hide");
    msg.innerText=`${winner} is the Winner!`;
    disableBoxes();
}
const checkWinner=()=>{
    for(let pattern of Winpatterns){
        let posval1=boxes[pattern[0]].innerText;
        let posval2=boxes[pattern[1]].innerText;
        let posval3=boxes[pattern[2]].innerText;
        if(posval1!="" && posval2!="" && posval3!="" ){
            if(posval1===posval2 && posval2===posval3){

                showWinner(posval1);
            }
        }

    }
}
newBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);               