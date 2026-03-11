// console.log("Welcome to Tic Tae Toe")
// let music=new Audio("bg.mp3")
// let audioTurn =new Audio("turn.mp3")
// let gameOver=new Audio("music.mp3")
// let turn ="X";
// let gameover=false;
 



// //FUnction to change the turn;
// const changeTurn=()=>{

//     return  turn ==="X"?"0":"X"

// }





// //function to check win
// const checkWin=()=>{
//     let boxtext=document.getElementsByClassName("boxtext");
//     let wins=[[0,1,2,5,5,0],[3,4,5,5,5,15],[6,7,8,5,15,0],[0,3,6,-5,15,90],[1,4,7,5,15,90],[2,5,8,15,15,90],[0,4,8],5,15,45,[2,4,6,5,15,135],]
//     wins.forEach(e=>{
//         if((boxtext[e[0]].innerText===boxtext[e[1]].innerText) && (boxtext[e[2]].innerText===boxtext[e[1]].innerText) && (boxtext[e[0]].innerText!=="")){
//             document.querySelector('.info').innerText=boxtext[e[0]].innerText+"Won"
//             gameover=true
//             document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="200px"
//             document.querySelector(".line").style.width="20vw";
//             document.querySelector(".line").style.transform=`translate(${e[3]}vw,${e[4]}vw) rotate(${e[5]}deg)`;
                 
//         }
        
//     })

    

// }

// //Game Logic
// //music.play();
// let boxes=document.getElementsByClassName("box");
// Array.from(boxes).forEach(element=>{
//     let boxtext=element.querySelector('.boxtext');
//     element.addEventListener('click',()=>{
//          if(boxtext.innerText===''){
//             boxtext.innerText=turn;
//             turn=changeTurn();
//             audioTurn.play();
//             checkWin();
//              if(!gameover){
//                 document.getElementsByClassName("info")[0].innerText= "Turn for "+turn;
//              }
//          }

         
//     })

    
// })
// //button logic
// let reset=document.getElementById("reset")
// reset.addEventListener('click',()=>{
//     let boxtexts=document.querySelectorAll('.boxtext');
//     Array.from(boxtexts).forEach(element=>{
//         element.innerText=""

//     });
//     turn="X"
//     gameover=false;
//      document.querySelector(".line").style.width="0vw";
//     document.getElementsByClassName("info")[0].innerText= "Turn for "+turn;
//     document.querySelector('.imgbox').getElementsByTagName('img')[0].style.width="0px"

// })

// console.log("Welcome to Tic Tac Toe")

// let music = new Audio("bg.mp3")
// let audioTurn = new Audio("turn.mp3")
// let gameOver = new Audio("gameover.mp3")

// let turn = "X"
// let gameover = false


// // Function to change the turn
// const changeTurn = () => {
//     return turn === "X" ? "O" : "X"
// }


// // Function to check win
// const checkWin = () => {

//     let boxtext = document.getElementsByClassName("boxtext")

//     let wins = [
//         [0,1,2,5,5,0],
//         [3,4,5,5,15,0],
//         [6,7,8,5,25,0],
//         [0,3,6,-5,15,90],
//         [1,4,7,5,15,90],
//         [2,5,8,15,15,90],
//         [0,4,8,5,15,45],
//         [2,4,6,5,15,135]
//     ]

//     wins.forEach(e => {

//         if (
//             boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
//             boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
//             boxtext[e[0]].innerText !== ""
//         ) {

//             document.querySelector('.info').innerText =
//                 boxtext[e[0]].innerText + " Won 🎉"

//             gameover = true
//             gameOver.play()

//             document.querySelector('.imgbox img').style.width = "200px"

//             document.querySelector(".line").style.width = "20vw"
//             document.querySelector(".line").style.transform =
//                 `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`
//         }
//     })
// }


// // Game Logic
// let boxes = document.getElementsByClassName("box")

// Array.from(boxes).forEach(element => {

//     let boxtext = element.querySelector('.boxtext')

//     element.addEventListener('click', () => {

//         if (boxtext.innerText === '' && !gameover) {

//             boxtext.innerText = turn

//             audioTurn.play()

//             checkWin()

//             turn = changeTurn()

//             if (!gameover) {
//                 document.getElementsByClassName("info")[0].innerText =
//                     "Turn for " + turn
//             }
//         }
//     })
// })


// // Reset Button Logic
// let reset = document.getElementById("reset")

// reset.addEventListener('click', () => {

//     let boxtexts = document.querySelectorAll('.boxtext')

//     Array.from(boxtexts).forEach(element => {
//         element.innerText = ""
//     })

//     turn = "X"
//     gameover = false

//     document.querySelector(".line").style.width = "0vw"

//     document.querySelector('.imgbox img').style.width = "0px"

//     document.getElementsByClassName("info")[0].innerText =
//         "Turn for " + turn
// })






console.log("Welcome to Tic Tac Toe")

let turn = "X"
let gameover = false

// Change Turn
const changeTurn = () => {
    return turn === "X" ? "O" : "X"
}


// Check Win
// const checkWin = () => {

//     let boxtext = document.getElementsByClassName("boxtext")

//     let wins = [
//         [0,1,2],
//         [3,4,5],
//         [6,7,8],
//         [0,3,6],
//         [1,4,7],
//         [2,5,8],
//         [0,4,8],
//         [2,4,6]
//     ]

//     wins.forEach(e => {

//         if(
//             boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
//             boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
//             boxtext[e[0]].innerText !== ""
//         ){
//             document.querySelector(".info").innerText =
//                 boxtext[e[0]].innerText + " Won 🎉"

//             gameover = true
//         }
//     })
// }


const checkWin = () => {

    let boxtext = document.getElementsByClassName("boxtext")

    let wins = [
        [0,1,2,5,5,0],
        [3,4,5,5,15,0],
        [6,7,8,5,25,0],
        [0,3,6,-5,15,90],
        [1,4,7,5,15,90],
        [2,5,8,15,15,90],
        [0,4,8,5,15,45],
        [2,4,6,5,15,135]
    ]

    wins.forEach(e => {

        if(
            boxtext[e[0]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[2]].innerText === boxtext[e[1]].innerText &&
            boxtext[e[0]].innerText !== ""
        ){

            document.querySelector(".info").innerText =
            boxtext[e[0]].innerText + " Won 🎉"

            gameover = true
            document.querySelector(".imgbox img").style.width = "200px";

            document.querySelector(".line").style.width = "20vw"

            document.querySelector(".line").style.transform =
            `translate(${e[3]}vw, ${e[4]}vw) rotate(${e[5]}deg)`
        }
    })
    let filled = 0

    for(let i=0;i<boxtext.length;i++){
        if(boxtext[i].innerText !== ""){
            filled++
        }
    }

    if(filled === 9 && !gameover){
        document.querySelector(".info").innerText = "Game Draw 🤝"
        gameover = true
    }
}


// AI Move
const aiMove = () => {

    if(gameover) return

    let boxes = document.querySelectorAll(".boxtext")

    let emptyBoxes = []

    boxes.forEach((box,index)=>{
        if(box.innerText === ""){
            emptyBoxes.push(index)
        }
    })

    if(emptyBoxes.length === 0) return

    let randomIndex = emptyBoxes[Math.floor(Math.random()*emptyBoxes.length)]

    boxes[randomIndex].innerText = "O"

    checkWin()

    turn = "X"

    if(!gameover){
        document.querySelector(".info").innerText = "Your Turn (X)"
    }
}


// Game Logic
let boxes = document.getElementsByClassName("box")

Array.from(boxes).forEach(element => {

    let boxtext = element.querySelector(".boxtext")

    element.addEventListener("click", () => {

        if(boxtext.innerText === "" && !gameover){

            boxtext.innerText = "X"

            checkWin()

            if(!gameover){
                document.querySelector(".info").innerText = "Computer Thinking..."
                setTimeout(aiMove, 500)
            }

        }

    })

})


// Reset Button
let reset = document.getElementById("reset")

reset.addEventListener("click", ()=>{

    let boxtexts = document.querySelectorAll(".boxtext")

    boxtexts.forEach(e=>{
        e.innerText=""
    })

    turn="X"
    gameover=false
    document.querySelector(".line").style.width="0vw"
    document.querySelector(".imgbox img").style.width="0px";

    document.querySelector(".info").innerText="Your Turn (X)"
})