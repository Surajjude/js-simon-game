var colorButton = ["red", "blue", "yellow", "green"];
var gamePattern = [];
var userClicked = [];
var started = false;
var level = 0;

$(document).on("keydown", function () {
  if (!started) {
    $("h1").text("level " + level);
    nextSequence();
    started = true;
  }
});

function nextSequence() {
  userClicked = [];
  level++;
  $("h1").text("level " + level);
  var randomColor = Math.floor(Math.random() * 4);
  gamePattern.push(colorButton[randomColor]);
  playSound(colorButton[randomColor]);
  $("#" + colorButton[randomColor])
    .fadeIn(100)
    .fadeOut(100)
    .fadeIn(100);
}

$(".square").on("click", function () {
  if (started) {
    var currentButton = $(this).attr("id");
    console.log(currentButton);
    userClicked.push(currentButton);

    animatePress(currentButton);
    if (level == userClicked.length) {
      checkAnswer(level);
    } else {
      for (var n = 0; n < userClicked.length; n++) {
        if (userClicked[n] == gamePattern[n]) {
          playSound(currentButton);
        } else {
          $("body").addClass("background-red");
          setTimeout(function () {
            $("body").removeClass("background-red");
            playSound("wrong");
          }, 200);
          gameOver();
        }
      }
    }
  }
});

function checkAnswer(level) {
  if (gamePattern[level - 1] == userClicked[level - 1]) {
    if (gamePattern.length == userClicked.length) {
      playSound(userClicked[level - 1]);
      setTimeout(function () {
        $("#title").text("level " + level);
        nextSequence();
      }, 1000);
    }
  } else {
    $("body").addClass("background-red");
    setTimeout(function () {
      $("body").removeClass("background-red");
      playSound("wrong");
    }, 200);
    gameOver();
  }
}

function animatePress(button) {
  $("#" + button).addClass("pressed");
  setTimeout(function () {
    $("#" + button).removeClass("pressed");
  }, 100);
}

function gameOver() {
  level = 0;
  started = false;
  $("#title").text("Press any key to play again!");
  gamePattern = [];
}

$(".instruction").hide();
$(".instruction-btn").click(function () {
  $(".instruction").slideToggle();
});

function playSound(button) {
  var clickSound = new Audio("./sounds/" + button + ".mp3");
  clickSound.play();
}