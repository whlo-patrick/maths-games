"use strict";
const math_var = {
    chi_name: "加數(1-20)",
    name: "math",
    maxAnswer: 19,
    initial_speed: 8,
};
game_var = math_var;
function eachGame_math() {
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
    for (let i = 0; i < 4; i++) {
        const ans = document.getElementById("ans" + i);
        if (ans != null) {
            ans.classList.remove("wrong");
            ans.classList.remove("right");
        }
    }
    const { left, right, answer } = (() => {
        function getFigure() {
            const left = Math.floor(Math.random() * number_series1.length);
            const right = Math.floor(Math.random() * number_series1.length);
            const answer = number_series1[left] + number_series1[right];
            if (answer <= game_var.maxAnswer) {
                return { left: left, right: right, answer: answer };
            }
            else {
                return getFigure();
            }
        }
        return getFigure();
    })();
    const fake1 = Math.floor(Math.random() * 2) == 0 ? answer - 1 : answer + 1;
    const fake2 = (() => {
        const min = Math.min(...number_series1) + Math.min(...number_series1);
        const max = Math.max(...number_series1) + Math.max(...number_series1);
        const diff = max - min;
        for (let i = 0; i < 1000; i++) {
            const genNo = min + Math.floor(Math.random() * diff);
            if (genNo != answer && genNo != fake1) {
                return genNo;
            }
        }
    })();
    const fake3 = (() => {
        const min = Math.min(...number_series1) + Math.min(...number_series1);
        const max = Math.max(...number_series1) + Math.max(...number_series1);
        const diff = max - min;
        for (let i = 0; i < 1000; i++) {
            const genNo = min + Math.floor(Math.random() * diff);
            if (genNo != answer && genNo != fake1 && genNo != fake2) {
                return genNo;
                break;
            }
        }
    })();
    if (fake1 == undefined || fake2 == undefined || fake3 == undefined) {
        return;
    }
    const selection = [answer, fake1, fake2, fake3];
    shuffle(selection);
    const box1Ele = document.getElementById("box1");
    if (box1Ele != null) {
        box1Ele.innerHTML = number_series1[left].toString();
    }
    const box2Ele = document.getElementById("box2");
    if (box2Ele != null) {
        box2Ele.innerHTML = number_series1[right].toString();
    }
    for (let i = 0; i < 4; i++) {
        const ansEle = document.getElementById("ans" + i);
        if (ansEle == null) {
            continue;
        }
        ansEle.innerHTML = selection[i].toString();
        ansEle.setAttribute("ans", selection[i].toString());
        if (selection[i] == answer) {
            ansEle.setAttribute("correct", "1");
        }
        else {
            ansEle.setAttribute("correct", "0");
        }
    }
    const target_ele = document.getElementById("targetObject");
    const target_style = getComputedStyle(target_ele);
    const moving_ele = document.getElementById("movingObject");
    const moving_style = getComputedStyle(moving_ele);
    let currentPosition = 0;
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
    }, 10 * speed);
    refreshID = refreshIntervalId;
}
function checkAns1(id, refreshIntervalId) {
    console.log(refreshID);
    console.log(currentPosition);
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
        andEle.classList.add("right");
        score++;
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
}
function checkAns(id, refreshIntervalId) {
    console.log(refreshID);
    console.log(currentPosition);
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
        andEle.classList.add("right");
        score++;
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
            eachGame_math();
        }, 2000);
    }
}
