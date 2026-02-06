var level = 0;
var started = false;
var gamePattern = [];
var userClickedPattern = [];
var buttonColors = ["red", "yellow", "green", "blue"];

$(document).keypress(function(){
    if(!started){
        $("h1").text("Level "+level);
        nextSequence();
        started = true;
    }
});

//for generating random patterns of color
function nextSequence() {
    userClickedPattern = [];
    level++;
    $("h1").text("Level "+level);
    var randomNumber = Math.floor(Math.random() * 4);
    var randomChosenColor = buttonColors[randomNumber];
    gamePattern.push(randomChosenColor);
    playSound(randomChosenColor);
    animatePress(randomChosenColor);
}

//playing sound at button click
function playSound(name) {
    var sound = new Audio("./sounds/"+name+".mp3");
    sound.play();
}

//animation effect to the button click
function animatePress(currentColor){
    $(".btn." + currentColor).addClass("pressed");
    setTimeout(function () {
        $(".btn." + currentColor).removeClass("pressed");
    }, 100);
}

//user clicking button
$(".btn").click(function () {
    var userChosenColor = this.id;
    userClickedPattern.push(userChosenColor);
    animatePress(userChosenColor);
    playSound(userChosenColor);
    checkAnswer(userClickedPattern.length-1);
});

//for checking answer 
function checkAnswer(currentLevel){
    if(gamePattern[currentLevel] === userClickedPattern[currentLevel]){
        console.log("Success");
        if(userClickedPattern.length === gamePattern.length){
            setTimeout(function(){
                nextSequence();

            },1000);
        }
    }//wrong answer
    else{
        $("body").addClass("game-over");
        var wrong = new Audio("./sounds/wrong.mp3");
        wrong.play();
        setTimeout(function(){
            $("body").removeClass("game-over");
        },200);
        $("h1").text("Game Over, Press Any Key to Restart");
        startOver();
    }
}

//for restarting game
function startOver(){
    level = 0;
    started = false;
    gamePattern = [];
}
