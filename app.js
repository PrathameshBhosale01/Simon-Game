let gameseq=[];
let userseq=[];
let highestScore=[];

let started=false;
let level=0;
let btns=["green","red","blue","yellow"];

let h2=document.querySelector("h2");
let highestscore=document.querySelector("#highscore");

document.addEventListener("keypress",function() {
    
  
    if(started == false){
        console.log("Game is started");
        started = true;

        levelUp();
    }
});

function gameFlash(arc){
    
    arc.classList.add("flash");
    setTimeout(function(){
        arc.classList.remove("flash");
    },350);

}
function userFlash(arc){
    
    arc.classList.add("userflash");
    setTimeout(function(){
        arc.classList.remove("userflash");
    },250);

}

function levelUp(){
    userseq=[];
    level++;
    h2.innerText=`Level:${level}`;

    let randIdx=Math.floor(Math.random()*4);
    let randClr=btns[randIdx];
    let randBtn=document.querySelector(`.${randClr}`);

    gameseq.push(randClr);
    console.log(gameseq);
    gameFlash(randBtn);
}

function checkAnswer(idx){
 
    if(userseq[idx] === gameseq[idx]){
        
        if(userseq.length == gameseq.length) {
            setTimeout(levelUp,1000);
        }
    } else{
        h2.innerHTML=`Game Over! Your score was:<b> ${level}</b> <br>Press any key to start.`; 
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
             document.querySelector("body").style.backgroundColor="white";
        },150)
        reset();  

    }  
}

function btnPress(){
  let btn=this;
  userFlash(btn);

  userColor=btn.getAttribute("id");
  userseq.push(userColor);
  console.log(userColor) //gets id of an arc when user press
  checkAnswer(userseq.length -1);  //index value
} 

    let allBtns=document.querySelectorAll(".arc");
    for(arc of  allBtns){
        arc.addEventListener("click",btnPress);
    }

function reset(){
    started=false;
       gameseq=[];
       userseq=[];
       Highest();   
       level=0;

    
}    
function Highest(){
  if(level>highestScore){  
  highestScore=level;
       console.log(highestScore)
       highestscore.innerText=`Highest Score: ${highestScore}`;

    }      
}    