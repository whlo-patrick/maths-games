"use strict";
const quickcount_var = {
    name: "quickcount",
    maxAnswer: 15,
    initial_speed: 6,
};
game_var = quickcount_var;
function compareCollusion(item1, item2) {
    let collusion = 0;
    if (item1.x > item2.x) {
        if (item1.x < item2.x + item2.size) {
            collusion++;
        }
    }
    else if (item2.x > item1.x) {
        if (item2.x < item1.x + item1.size) {
            collusion++;
        }
    }
    else {
        collusion++;
    }
    if (item1.y > item2.y) {
        if (item1.y < item2.y + item2.size) {
            collusion++;
        }
    }
    else if (item2.y > item1.y) {
        if (item2.y < item1.y + item1.size) {
            collusion++;
        }
    }
    else {
        collusion++;
    }
    if (collusion == 2) {
        return true;
    }
    else {
        return false;
    }
}
function eachGame_quickcount(lastDigitArray) {
    for (let j = 1; j <= 11; j++) {
        const ele = document.getElementById("pic" + j);
        if (ele == null) {
            return;
        }
        ele.style.display = "none";
    }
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
    for (let i = 4; i <= 11; i++) {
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
            const answer = number_series5[Math.floor(Math.random() * number_series5.length)];
            if (answer >= Math.min(...number_series5) && answer <= Math.max(...number_series1) && answer != lastDigit) {
                return answer;
            }
            else {
                return getFigure();
            }
        }
        return getFigure();
    })();
    console.log(answer);
    const boxEle = document.getElementById("box");
    if (boxEle != null) {
        boxEle.innerHTML = answer.toString();
    }
    const canvasEle = document.getElementById("canvas");
    if (canvasEle == null) {
        return;
    }
    const canvasPara = getComputedStyle(canvasEle);
    const width = parseFloat(canvasPara.width);
    const height = parseFloat(canvasPara.height);
    const points = [];
    for (let j = 1; j <= answer; j++) {
        console.log(j);
        function coordinate() {
            const ele = document.getElementById("pic" + j);
            if (ele == null) {
                return;
            }
            const eee = getComputedStyle(ele);
            const size = ((30 + Math.floor(Math.random() * 20)) / 400) * width;
            const size_in_percentage = (size / 400) * 100;
            const y_coo = Math.floor(Math.random() * (height - size));
            const x_coo = Math.floor(Math.random() * (width - size));
            let error = 0;
            points.forEach((item) => {
                if (compareCollusion(item, { x: x_coo, y: y_coo, size: size })) {
                    error++;
                }
            });
            if (error > 0) {
                return coordinate();
            }
            else {
                ele.style.left = x_coo.toString();
                ele.style.top = y_coo.toString();
                ele.style.width = size_in_percentage.toString() + "%";
                ele.style.maxWidth = size.toString();
                ele.style.display = "block";
                points.push({ x: x_coo, y: y_coo, size: size });
            }
        }
        coordinate();
    }
    for (let i = 4; i <= 11; i++) {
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
function checkAns_quickcount(id, refreshIntervalId) {
    console.log(refreshID);
    console.log(currentPosition, current);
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
            eachGame_quickcount([id]);
        }, 2000);
    }
}
