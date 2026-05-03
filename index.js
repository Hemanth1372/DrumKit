let fileName;

function playSound() {
    var audio = new Audio(fileName);
    audio.play();
}


function keyPressed(key) {
    switch (key) {
        case 'w' : fileName = "./sounds/tom-1.mp3"; playSound(); break;
        case 'a' : fileName = "./sounds/tom-2.mp3"; playSound(); break;
        case 's' : fileName = "./sounds/tom-3.mp3"; playSound(); break;
        case 'd' : fileName = "./sounds/tom-4.mp3"; playSound(); break; 
        case 'j' : fileName = "./sounds/snare.mp3"; playSound(); break;
        case 'k' : fileName = "./sounds/crash.mp3"; playSound(); break;
        case 'l' : fileName = "./sounds/kick-bass.mp3"; playSound();break;
        default: break;
    }
}

function buttonAnimation(key) {
    document.querySelector("."+key).classList.add("pressed");   
    setTimeout(function() {
        document.querySelector("."+key).classList.remove("pressed");
    }, 10);
    
}
 
document.addEventListener("keydown", (event) => {
    var key = event.key;
    keyPressed(key);
    buttonAnimation(key);
}); 

let len = document.querySelectorAll(".drum").length;
for(let i=0;i<len;i++)
    document.querySelectorAll(".drum")[i].addEventListener("click", (event) => {keyPressed(event.srcElement.id); buttonAnimation(event.srcElement.id)});

