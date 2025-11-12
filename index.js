let gameSeq=[];
let userSeq=[];
let btns=["red","yellow","purple","green"];

let start= false;
let level= 0;
let h2= document.querySelector("h2");

document.addEventListener("keypress",function(){
    if(start==false){
        console.log("game started");
        start=true;


        levelUp();
    }
});

function gameFlash(btn){
 btn.classList.add("flash") ;
 setTimeout(function(){
    btn.classList.remove("flash");
 },250);
};
function userFlash(btn){
    btn.classList.add("userFlash") ;
    setTimeout(function(){
       btn.classList.remove("userFlash");
    },250);
   };


function levelUp(){
    userSeq=[];
    level++;
    h2.innerText=`level ${level}`;
    let randInd= Math.floor(Math.random()*3);
    let randColor=btns[randInd];
    let randBtn= document.querySelector(`.${randColor}`);
    // console.log(randInd);
    // console.log(randColor);
    // console.log(randBtn);
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
};

function checkAns(idx){
   
    if(userSeq[idx]==gameSeq[idx]){
      if(userSeq.length==gameSeq.length){
       setTimeout( levelUp,1000);      }
    }else{
       h2.innerHTML=`game over!! Your score was<b>${level}</b> Press any key to restart`;
       document.querySelector("body").style.backgroundColor="red";
       setTimeout( function(){
        document.querySelector("body").style.backgroundColor="white";
       }150);
       reset();
    }
    
}
function btnPress(){
   // console.log(this);
    let btn= this;
    userFlash(btn);
    userColor=btn.getAttribute("id");
    userSeq.push(userColor);
    checkAns(userSeq.length-1);
};

let allBtn= document.querySelectorAll(".btn");
for (bt of allBtn){
    bt.addEventListener("click", btnPress);
}
function reset(){
    start=false;
    gameSeq=[];
    userSeq=[];
    level=0;
}