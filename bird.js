const bird = document.getElementById('bird');

let birdTop = 250;
let birdLeft = 50;
let gravity = 2;
let gameSpeed = 2;
let isGameOver = false;
let score = 0;
let bestScore = 0; 

const bgMusic = new Audio("birdsong.mp3"); 
bgMusic.loop = true;
bgMusic.volume = 0.3; 

function initializeGame(){
    birdTop = 250;
    isGameOver = false;
    score = 0;
    bird.style.top = birdTop + "px";

    const playBtn = document.getElementById("play-again");
    if(playBtn) playBtn.style.display = "none";

    document.getElementById("score").innerText = "Score: " + score;
    document.getElementById("best-score").innerText = "Best: " + bestScore;
    document.addEventListener("keydown", jump);
    document.addEventListener("keydown", function startMusic() {
        bgMusic.play().catch(() => console.log("User interaction required to play audio."));
        document.removeEventListener("keydown", startMusic);
    });
}

// Bird jump
function jump(){
    if(!isGameOver){
        birdTop -= 50;
        if(birdTop < 0) birdTop = 0;
        bird.style.top = birdTop + "px";
    }
}

// Gravity
function applyGravity(){
    if(!isGameOver){
        birdTop += gravity;
        if(birdTop > 560) birdTop = 560;
        bird.style.top = birdTop + "px";
    }
}

// Move pipes
function movePipes(){
    const pipes = document.querySelectorAll('.pipe');
    
    pipes.forEach(pipe => {
        let pipeLeft = parseInt(pipe.style.left);
        if(pipeLeft > -60){
            pipe.style.left = (pipeLeft - gameSpeed) + "px";
            
            if(pipeLeft + 60 === birdLeft){
                score++;
                document.getElementById("score").innerText = "Score: " + score;
            }
        }else{
            pipe.style.left = "400px"; 
        }
    })
}

// Detect collision
function detectCollision(){
    const pipes = document.querySelectorAll('.pipe');
    pipes.forEach(pipe => {
        let pipeLeft = parseInt(pipe.style.left);
        let pipeTop = parseInt(pipe.style.top);
        let pipeHeight = parseInt(pipe.style.height);

        if(
            birdLeft + 40 > pipeLeft &&
            birdLeft < pipeLeft + 60 &&
            birdTop + 40 > pipeTop &&
            birdTop < pipeTop + pipeHeight
        ){
            gameOver();
        }
    });

    if(birdTop <= 0 || birdTop >= 560){
        gameOver();
    }
}

// Game over
function gameOver(){
    isGameOver = true;

    if(score > bestScore){
        bestScore = score;
        document.getElementById("best-score").innerText = "Best: " + bestScore;
    }

    const playBtn = document.getElementById("play-again");
    if(playBtn) playBtn.style.display = "block";

    bgMusic.pause();
    bgMusic.currentTime = 0;
}

function resetPipes(){
    const pipes = document.querySelectorAll('.pipe');
    pipes.forEach(pipe => {
        pipe.style.left = "400px";
    });
}

function gameLoop(){
    if(!isGameOver){
        applyGravity();
        movePipes();
        detectCollision();
        requestAnimationFrame(gameLoop);
    }
}

document.addEventListener("DOMContentLoaded", function(){
    initializeGame();
    gameLoop();

    const playBtn = document.getElementById("play-again");
    if(playBtn){
        playBtn.addEventListener("click", () => {
            playBtn.style.display = "none";
            initializeGame();
            resetPipes();
            gameLoop();
        });
    }
});
