function nextSequence() {
    let randomNumber = Math.floor(Math.random() * 4) ;
    randomChosenColor = buttonColors[randomNumber];

    gamePattern.push(randomChosenColor);

    $("#"+randomChosenColor).fadeOut(100).fadeIn(100)

    playSound(randomChosenColor)

    level += 1;
    $("h1").text("Level "+level);
    userClickedPattern.length = 0;
}

function playSound(color){
    const audio = new Audio('sounds/'+color+'.mp3'); 
    audio.play();
}

function animatePress(currentColor) {
    $("#"+currentColor).addClass("pressed");
    setTimeout(function(){
        $("#"+currentColor).removeClass("pressed");

    },100)
}

function animateWrong() {
    $("body").removeClass("game-view").addClass("wrong");
    setTimeout(function(){
        $("body").removeClass("wrong").addClass("game-view");

    },200)
}

function checkSequence(currentLevel){
    if(gamePattern[currentLevel] !== userClickedPattern[userClickedPattern.length - 1]) {
        return false;
    }
    return true;
    }

const buttonColors = ["red", "blue", "green", "yellow"];
let randomChosenColor = '';
const gamePattern = [];
const userClickedPattern = [];
let gameStarted = false;
let level = 0;

$(document).keypress(function(){
    if(!gameStarted) {
        gameStarted = true;
        nextSequence();
    }
});
let clickCount = -1;
$(".btn").click(function(){
++clickCount;
if(gamePattern.length > 0 && clickCount > gamePattern.length) {
    gameStarted = false;
    $("h1").text('Game Over, Press Any Key to Restart')
    playSound(wrong)
    
}
const userChosenColor = $(this).attr("id");
userClickedPattern.push(userChosenColor);
animatePress(userChosenColor)
playSound(userChosenColor)
if(checkSequence(clickCount)){
    if(clickCount + 1 === gamePattern.length) {
        setTimeout(nextSequence, 1000)
        clickCount = -1;
    }
} else {
    gameStarted = false;
    level = 0;
    userClickedPattern.length = 0;
    gamePattern.length = 0;
    clickCount = -1;
    $("h1").text('Game Over, Press Any Key to Restart')
    animateWrong()
    playSound("wrong")
    

}
})

