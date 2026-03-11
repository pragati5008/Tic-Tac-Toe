// console.log("Welcome to Spotify");
// //intialize the variable
// let songIndex=0;
// let audioElement=new Audio('1song.mp3');
// let masterPlay=document.getElementById('masterPlay');
// let myProgressBar =document.getElementById('myProgressBar');
// let gif=document.getElementById('gif');
// let masterSongName=document.getElementById('masterSongName');
// let songitems=Array.from(document.getElementsByClassName('songItem'));
// let songs=[
//     {songName:"Salame -e-Ishq",filePath:"1.mp3",coverPath:"imageletme.jpg"},
//     {songName:"happy",filePath:"2.mp3",coverPath:"images.jpeg"},
//     {songName:"cindrella",filePath:"3.mp3",coverPath:"imageletme.jpg"},
//     {songName:"Salame -element-Ishq",filePath:"4.mp3",coverPath:"images.jpeg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
//     {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"},]
//     //audioElement.play();
// songitems.forEach((element,i)=>{
//     element.getElementsByTagName('img')[0].src=songs[i].coverPath;
//     element.getElementsByClassName('songname')[0].innerText=songs[i].songName;
// })

//     //Handle play/pause click
//     masterPlay.addEventListener('click',()=>{
//         if(audioElement.paused || audioElement.currentTime<=0){
//             audioElement.play();
//             gif.style.opacity=1;
//             masterPlay.classList.remove('fa-play-circle');
//             masterPlay.classList.add('fa-pause-circle');
//             gif.style.opacity=1;
//         }
        
//         else{
//             audioElement.pause();
//             masterPlay.classList.remove('fa-pause-circle');
//             masterPlay.classList.add('fa-play-circle');
//             gif.style.opacity=0;


//         }
//     })
 
 



// //Listen to Events
// audioElement.addEventListener('timeupdate',()=>{

//     //update Seekbar
//     progress=parseInt((audioElement.currentTime/audioElement.duration)*100);
    
//     myProgressBar.value=progress;
// });
// myProgressBar.addEventListener('change',()=>{
//     audioElement.currentTime=myProgressBar.value*audioElement.duration/100;
// })


// makeAllPlays=()=>{
//     Array.from(document.getElementsByClassName('songitemPlay')).forEach((el)=>{

    
//         el.classList.remove('fa-pause-circle');
//         el.classList.add('fa-play-circle');
    
// })


// }
// Array.from(document.getElementsByClassName('songitemPlay')).forEach((element)=>{
//     element.addEventListener('click',(element)=>{
//         makeAllPlays();
//         songIndex=parseInt(element.target.id);
//         element.target.classList.remove('fa-play-circle');
//         element.target.classList.add('fa-pause-circle');
//         audioElement.src = `${songIndex+1}.mp3`;
//         audioElement.currentTime=0;
//         audioElement.play();
//     })
// })
// document.getElementById('next').addEventListener('click',()=>{
//     if(songIndex>=9){
//         songIndex=0;
//     }
//     else{
//         songIndex+=1;
//     }
//     audioElement.src = songs[songIndex].filePath;
//      //audioElement.src=`${songIndex+1}.mp3`;
//     masterSongName.innerText=songs[songIndex].songName;
//     audioElement.currentTime=0;
//     audioElement.play();
//     masterPlay.classList.remove('fa-play-circle');
//     masterPlay.classList.add('fa-pause-circle');
     

// })
// document.getElementById('previous').addEventListener('click',()=>{
//     if(songIndex<=0){
//         songIndex=0;
//     }
//     else{
//         songIndex-=1;
//     }
//     audioElement.src = songs[songIndex].filePath;
//    // audioElement.src=`${songIndex+1}.mp3`;
//     masterSongName.innerText=songs[songIndex].songName;
//     audioElement.currentTime=0;
//     audioElement.play();
//     masterPlay.classList.remove('fa-play-circle');
//     masterPlay.classList.add('fa-pause-circle');
     

// })
 
console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('1song.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let songitems = Array.from(document.getElementsByClassName('songItem'));

let songs = [
    {songName:"Salame -e-Ishq",filePath:"1.mp3",coverPath:"imageletme.jpg"},
    {songName:"happy",filePath:"2.mp3",coverPath:"images.jpeg"},
    {songName:"cindrella",filePath:"3.mp3",coverPath:"imageletme.jpg"},
    {songName:"Salame -element-Ishq",filePath:"4.mp3",coverPath:"images.jpeg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"imageletme.jpg"},
    {songName:"Salame -element-Ishq",filePath:"2.mp3",coverPath:"images.jpeg"}
];

// load song list
songitems.forEach((element,i)=>{
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songname')[0].innerText = songs[i].songName;
});

// play/pause master
masterPlay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// progress bar
audioElement.addEventListener('timeupdate',()=>{
    let progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// FIXED makeAllPlays (error was here)
makeAllPlays = ()=>{
    Array.from(document.getElementsByClassName('songitemPlay')).forEach((el)=>{
        el.classList.remove('fa-pause-circle');
        el.classList.add('fa-play-circle');
    });
};

// FIXED click handler (error was here)
Array.from(document.getElementsByClassName('songitemPlay')).forEach((el)=>{
    el.addEventListener('click',(e)=>{
        makeAllPlays();
        let index = parseInt(e.target.id);

        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');

        audioElement.src = songs[index].filePath;
        audioElement.currentTime = 0;
        audioElement.play();

        masterSongName.innerText = songs[index].songName;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});

// next
document.getElementById('next').addEventListener('click',()=>{
    if(songIndex >= songs.length-1){
        songIndex = 0;
    } else {
        songIndex++;
    }

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});

// previous
document.getElementById('previous').addEventListener('click',()=>{
    if(songIndex <= 0){
        songIndex = 0;
    } else {
        songIndex--;
    }

    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});