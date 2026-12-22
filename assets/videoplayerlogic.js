(() => {

let telePlayer;
let teleNameBar;
let pauseButton;
let loopButton;

function refreshPlayerElements() {
    let newTelePlayer = document.getElementById("tele");

    if (telePlayer !== newTelePlayer) {
        if (telePlayer) {
            telePlayer.removeEventListener("ended", onVideoEnd);
        }

        telePlayer = newTelePlayer;

        if (telePlayer) {
            telePlayer.addEventListener("ended", onVideoEnd);
        }
    }

    teleNameBar = document.getElementById("telenamebar");
    pauseButton = document.getElementById("playpausebutton");
    loopButton = document.getElementById("looptoggle");
}

refreshPlayerElements();
const delay = ms => new Promise(res => setTimeout(res, ms));

telePlayer.addEventListener('ended', onVideoEnd, false);


function shuffle(array) {
  let currentIndex = array.length;

  // While there remain elements to shuffle...
  while (currentIndex != 0) {

    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [array[currentIndex], array[randomIndex]] = [
      array[randomIndex], array[currentIndex]];
  }
}

shuffle(animationList)
var currentVideo = -1

function changeVid(newSRC, mediaName) {
    refreshPlayerElements();
    telePlayer = document.getElementById("tele");
    telePlayer.muted = false;
    telePlayer.src = newSRC;
    telePlayer.load();
    telePlayer.play();
    let fullname = "‣ " + mediaName + " ‣"
    console.log("Variable:", telePlayer);
    console.log("Direct:", document.getElementById("tele"));
    console.log("Same element:", telePlayer === document.getElementById("tele"));
    if (fullname.length < 32) {
        teleNameBar.innerHTML = "‣ " + mediaName + " ‣"
    }
    else {
        teleNameBar.innerHTML = fullname.substring(0,29) + "..."  + " ‣"
    }

    pauseButton.src = "assets/tele/controls/telepause.webp"
}

function playpauseVid() {
    refreshPlayerElements();
    if (teleNameBar.innerHTML != "select a media...") {
        if (telePlayer.paused) {
            telePlayer.play()
            pauseButton.src = "assets/tele/controls/telepause.webp"
            teleNameBar.innerHTML = "..."
        } 
        else {
            telePlayer.pause()
            pauseButton.src = "assets/tele/controls/teleplay.webp"
            teleNameBar.innerHTML = "paused."
        }
    }  
}

const skipVid = async (value) => {
    refreshPlayerElements();
    if (teleNameBar.innerHTML != "select a media...") {
        let timeLeft = Math.floor(telePlayer.duration*10)/10
        telePlayer.currentTime += value
        let timeNow = Math.floor(telePlayer.currentTime*10)/10
        teleNameBar.innerHTML = timeNow + " / " + timeLeft
        await delay(2000)
        if (teleNameBar.innerHTML == timeNow + " / " + timeLeft) {
            if (telePlayer.paused) {
                
                teleNameBar.innerHTML = "paused."
            } 
            else {
                teleNameBar.innerHTML = "..."
            }
        }
    }
}

var loopType = "noloop"
function loopVid() {
    refreshPlayerElements();
    if (loopType == "noloop") {
        loopType = "loop"
        loopButton.src = "assets/tele/controls/teleloopon.webp"
    } else if (loopType == "loop") {
        loopType = "tvloop"
        loopButton.src = "assets/tele/controls/telelooprandom.webp"
        if (teleNameBar.innerHTML == "select a media...") {
            telePlayer.src = "assets/tele/telescreentvmode.webm"
            currentVideo = -1
        }
    } else if (loopType == "tvloop") {
        loopType = "noloop"
        loopButton.src = "assets/tele/controls/teleloopoff.webp"
    }
}


function onVideoEnd() {
    refreshPlayerElements();
    if (telePlayer.src == "assets/tele/screenwaiting.webm") {
        telePlayer.currentTime = 0
        telePlayer.play()
    } 
    else if (telePlayer.src != "https://file.garden/aqpxu2Xqr5_e-KgS/creditsroll.webm" ) {
        if (loopType == "loop") {
            telePlayer.currentTime = 0
            telePlayer.play()
        } else if (loopType == "tvloop") {
            currentVideo++
            if (currentVideo == animationList.length) {
                currentVideo = -1
                teleNameBar.innerHTML = "thanks for tuning in!"
                telePlayer.muted = false
                telePlayer.src = "https://file.garden/aqpxu2Xqr5_e-KgS/creditsroll.webm"
            } else {
                telePlayer.src = animationList[currentVideo]
                teleNameBar.innerHTML = "tv mode (" + currentVideo + ")"
                telePlayer.muted = false
            }
            pauseButton.src = "assets/tele/controls/telepause.webp"
        } else {
            telePlayer.src = "assets/tele/screenwaiting.webm"
            teleNameBar.innerHTML = "select a media..."
        }
    }
}

window.changeVid = changeVid;
window.playpauseVid = playpauseVid;
window.loopVid = loopVid;
window.skipVid = skipVid;

})();

