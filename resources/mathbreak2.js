"use strict";
const mathbreak2_var = {
    chi_name: "折數（算式)",
    name: "mathbreak2",
    maxAnswer: 10,
    initial_speed: 8,
};
game_var = mathbreak2_var;
function eachGame_mathbreak2(lastDigitArray) {
    const answer = (() => {
        function getFigure() {
            const left = Math.floor(Math.random() * number_series1.length);
            const right = Math.floor(Math.random() * number_series1.length);
            const answer = number_series1[left] + number_series1[right];
            if (answer > 10) {
                return { left: number_series1[left], right: number_series1[right], answer: answer };
            }
            else {
                return getFigure();
            }
        }
        return getFigure();
    })();
    const box1Ele = document.getElementById("number1");
    if (box1Ele != null) {
        box1Ele.innerHTML = answer.left.toString();
    }
    const box2Ele = document.getElementById("number2");
    if (box2Ele != null) {
        box2Ele.innerHTML = answer.right.toString();
    }
    let speed = 50 - score * 0.125;
    const refreshIntervalId = setInterval(function () {
        currentPosition += 1;
        console.log(original, currentPosition, speed);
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
            const a = localStorage.getItem("mathbreak_score");
            if (a == null) {
                localStorage.setItem("mathbreak_score", score.toString());
            }
            else {
                if (score > parseInt(a))
                    localStorage.setItem("mathbreak_score", score.toString());
            }
            const highEle = document.getElementById("highscore");
            if (highEle != null) {
                const a = localStorage.getItem("mathbreak_score");
                if (a != null) {
                    highEle.innerHTML = a.toString();
                }
            }
        }
    }, speed * 10);
    refreshID = refreshIntervalId;
}
function passVar(numb) {
    const b = document.getElementById("number" + numb);
    const topBox1 = document.getElementById("box1");
    const topBox2 = document.getElementById("box2");
    if (topBox1 == null) {
        return;
    }
    if (topBox2 == null) {
        return;
    }
    topBox1.classList.remove("pointing");
    topBox1.classList.add("not_pointing");
    topBox1.innerHTML = "";
    topBox2.classList.remove("pointing");
    topBox2.classList.add("not_pointing");
    topBox2.innerHTML = "";
    const topEle = document.getElementById("boxtop");
    if (b == null) {
        return;
    }
    if (topEle == null) {
        return;
    }
    topEle.classList.add("not_pointing");
    topEle.classList.remove("pointing");
    topEle.innerHTML = parseInt(b.innerHTML).toString();
    const box1Ele = document.getElementById("box1");
    if (box1Ele == null) {
        return;
    }
    box1Ele.classList.add("pointing");
    box1Ele.classList.remove("not_pointing");
    const temp = numb == 1 ? 2 : 1;
    const c = document.getElementById("number" + temp);
    if (c == null) {
        return;
    }
    const numberCheck = parseInt(c.innerHTML);
    if (numberCheck == null) {
        return;
    }
    for (let i = 1; i <= 9; i++) {
        const ansEle = document.getElementById("ans" + i);
        if (ansEle == null) {
            continue;
        }
        if (i == 10 - numberCheck || i == parseInt(b.innerHTML) - (10 - numberCheck)) {
            ansEle.setAttribute("correct", "1");
        }
        else {
            ansEle.setAttribute("correct", "0");
        }
    }
}
function checkAns_mathbreak2(id, refreshIntervalId) {
    console.log(refreshID);
    console.log(currentPosition);
    const topEle = document.getElementById("boxtop");
    if (topEle == null) {
        console.log("null)");
        return;
    }
    if (topEle.innerHTML == "") {
        return;
    }
    const topBox1 = document.getElementById("box1");
    const topBox2 = document.getElementById("box2");
    if (topBox1 == null) {
        return;
    }
    if (topBox2 == null) {
        return;
    }
    if (topBox2.classList.contains("pointing")) {
        topBox2.innerHTML = id.toString();
        topBox2.classList.remove("pointing");
        topBox2.classList.add("not_pointing");
    }
    if (topBox1.classList.contains("pointing")) {
        topBox1.innerHTML = id.toString();
        topBox2.classList.add("pointing");
        topBox2.classList.remove("not_pointing");
        topBox1.classList.remove("pointing");
        topBox1.classList.add("not_pointing");
    }
    if (topBox2.innerHTML != "" && topBox1.innerHTML != "") {
        const box1Ele = document.getElementById("number1");
        const box2Ele = document.getElementById("number2");
        const total = (() => {
            if (box1Ele != null && box2Ele != null) {
                return parseInt(box1Ele.innerHTML) + parseInt(box2Ele.innerHTML);
            }
            return 0;
        })();
        console.log("start validation");
        const answers = [parseInt(topBox2.innerHTML), parseInt(topBox1.innerHTML)];
        console.log(answers);
        const incorrectMessage = [];
        if (answers[0] + answers[1] != parseInt(topEle.innerHTML)) {
            console.log("not equal");
            incorrectMessage.push(`${answers[0]} + ${answers[1]} not equal to ${parseInt(topEle.innerHTML)}`);
        }
        if (!answers.includes(total - 10)) {
            incorrectMessage.push(`Wrong pairing`);
        }
        if (incorrectMessage.length == 0) {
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
        }
        if (incorrectMessage.length == 0) {
            clearInterval(refreshIntervalId);
            setTimeout(() => {
                eachGame_mathbreak2([]);
            }, 2000);
        }
    }
}
