let gameSeq=[];
let userSeq=[];

let started=false;
let level=0;

let btns=["red","orange","green","blue"];
let h2=document.querySelector("h2");

// first step=keypress->game start
document.addEventListener("keypress",function(){
   if(started==false){
    console.log("game is started");
    started=true;

    //game start levelup krdo
    levelUp();

   }
    // console.log("game started");
})
//white color
//function for btnFlash
function gameFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}

//green color
//function for btnFlash
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },250);
}

//second step=button flash and levelup
function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;

    //random btn choose 
    let ranIdx=Math.floor(Math.random()*4);
    let ranColor=btns[ranIdx];
    let ranbtn=document.querySelector(`.${ranColor}`);
    // console.log(ranIdx);
    // console.log(ranColor);
    // console.log(ranbtn);

    gameSeq.push(ranColor);
    //console.log(gameSeq);
    gameFlash(ranbtn);
}

function checkAns(){
   //console.log("curr level is:",level);
    let idx=userSeq.length-1;
    if(userSeq[idx]===gameSeq[idx]){
        if(userSeq.length === gameSeq.length){
            setTimeout(levelUp,1000);
            //levelUp();
        }
    }else{
        h2.innerHTML=`Game Over!Your score was <b>${level}</b> <br> Press any key to start`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        reset();
    }
}
//step-3 button [idxevent listener
function btnPress(){
    //console.log(this);
  //  console.log("button was pressed");
    let btn=this;
    userFlash(btn);
    
    let userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns();
    //console.log(userColor);
}


let allBtn=document.querySelectorAll(".btn");
for(btn of allBtn){
    btn.addEventListener("click",btnPress);
}

//game over then reset the game
function reset(){
    started=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}

