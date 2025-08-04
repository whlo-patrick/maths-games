"use strict";
const mathbreak_var = {
    chi_name: "折數",
    name: "mathbreak",
    maxAnswer: 10,
    initial_speed: 8,
};
game_var = mathbreak_var;
function eachGame_mathbreak(lastDigitArray) {
    const highEle = document.getElementById("highscore");
    if (highEle == null) {
        return;
    }
    const gameStorage = getStorage(game_var["name"]);
    const highScoreValue = (() => {
        if (gameStorage == null) {
            return 0;
        }
        return gameStorage.score;
    })();
    highEle.innerHTML = highScoreValue.toString();
    const lastDigit = (() => {
        if (lastDigitArray.length == 0) {
            return 0;
        }
        if (lastDigitArray.length == 1) {
            return lastDigitArray[0];
        }
    })();
    if (lastDigit == undefined) {
        return;
    }
    for (let i = 1; i <= 9; i++) {
        const boxEle = document.getElementById("ans" + i);
        if (boxEle != null) {
            boxEle.classList.remove("wrong");
            boxEle.classList.remove("right");
            boxEle.classList.remove("quickright");
            boxEle.innerHTML = i.toString();
        }
    }
    const answer = (() => {
        function getFigure() {
            const answer = Math.floor(Math.random() * number_series3.length);
            if (answer >= Math.min(...number_series3) && answer <= Math.max(...number_series3) && answer != lastDigit) {
                return answer;
            }
            else {
                return getFigure();
            }
        }
        return getFigure();
    })();
    const another = (() => {
        function getFigure() {
            const t = Math.floor(Math.random() * number_series3.length);
            if (t >= Math.min(...number_series3) && t <= Math.max(...number_series3) && answer + t < game_var.maxAnswer) {
                return t;
            }
            else {
                return getFigure();
            }
        }
        return getFigure();
    })();
    const box1Ele = document.getElementById("box1");
    if (box1Ele != null) {
        box1Ele.innerHTML = (answer + another).toString();
    }
    const box2Ele = document.getElementById("box2");
    if (box2Ele != null) {
        box2Ele.innerHTML = another.toString();
    }
    for (let i = 1; i <= 9; i++) {
        const boxEle = document.getElementById("ans" + i);
        if (boxEle != null) {
            if (i == answer) {
                boxEle.setAttribute("correct", "1");
            }
            else {
                boxEle.setAttribute("correct", "0");
            }
        }
    }
    speed = game_var.initial_speed - score / 10;
    const refreshIntervalId = setInterval(function () {
        currentPosition += 1;
        const movingEle = document.getElementById("movingObject");
        if (movingEle != null) {
            movingEle.style.left = `${original + (currentPosition / 100) * different_distance}px`;
        }
        if (currentPosition >= 100) {
            clearInterval(refreshIntervalId);
            const popupEle = document.getElementById("popUp");
            if (popupEle != null) {
                popupEle.style.display = "block";
            }
            const popupTextEle = document.getElementById("popUpText");
            if (popupTextEle != null) {
                popupTextEle.style.display = "block";
            }
            if (score >= highScoreValue) {
                const jsonObject = {
                    game: game_var["name"],
                    score: score,
                    chi_name: game_var["chi_name"],
                };
                setStorage(game_var["name"], jsonObject);
            }
            const highEle = document.getElementById("highscore");
            if (highEle != null) {
                highEle.innerHTML = score.toString();
            }
        }
    }, speed * 10);
    refreshID = refreshIntervalId;
}
function checkAns_mathbreak(id, refreshIntervalId) {
    const andEle = document.getElementById("ans" + id);
    if (andEle == null) {
        return;
    }
    const isCorrect = andEle.getAttribute("correct");
    if (isCorrect == null) {
        return;
    }
    if (parseInt(isCorrect) == 0) {
        andEle.setAttribute("correct", "2");
        andEle.innerHTML = "X";
        andEle.classList.add("wrong");
        currentPosition += 30;
    }
    if (parseInt(isCorrect) == 1) {
        andEle.innerHTML = "✔";
        if (currentPosition < 40) {
            andEle.classList.add("quickright");
            score = score + 2;
        }
        else {
            andEle.classList.add("right");
            score++;
        }
        const scoreEle1 = document.getElementById("scoreNumber");
        if (scoreEle1 != null) {
            scoreEle1.innerHTML = score.toString();
        }
        const scoreEle2 = document.getElementById("scoreNumberDisplay");
        if (scoreEle2 != null) {
            scoreEle2.innerHTML = score.toString();
        }
        currentPosition = Math.max(0, current - 50);
        document.querySelectorAll(".answer").forEach((x) => {
            x.setAttribute("correct", "2");
        });
    }
    if (parseInt(isCorrect) == 1) {
        clearInterval(refreshIntervalId);
        setTimeout(() => {
            eachGame_mathbreak([10 - id]);
        }, 2000);
    }
}
