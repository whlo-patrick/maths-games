"use strict";
let score = 0;
let refreshID;
let different_distance = 0;
let currentPosition = 0;
let original = 0;
let speed = 0;
const number_series1 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const number_series3 = [1, 2, 3, 4, 5, 6, 7];
const number_series5 = [4, 5, 6, 7, 8, 9];
let game_var = {};
function getStorage(game) {
    const a = localStorage.getItem("gameStorage");
    if (a == null) {
        return undefined;
    }
    const jsonObject = JSON.parse(a);
    for (let i = 0; i < jsonObject.length; i++) {
        if (jsonObject[i].game == game) {
            return jsonObject[i];
        }
    }
}
function setStorage(game, storage) {
    const a = localStorage.getItem("gameStorage");
    const jsonObject = (() => {
        if (a == null) {
            return [];
        }
        else {
            return JSON.parse(a);
        }
    })();
    let found = 0;
    for (let i = 0; i < jsonObject.length; i++) {
        if (jsonObject[i].game == game) {
            jsonObject[i] = storage;
            found = 1;
        }
    }
    if (found == 0) {
        jsonObject.push(storage);
    }
    localStorage.setItem("gameStorage", JSON.stringify(jsonObject));
}
function eachGame(para = []) {
    console.log(game_var.name);
    if (game_var.name == "math") {
        eachGame_math();
    }
    if (game_var.name == "math10") {
        eachGame_math10(para);
    }
    if (game_var.name == "mathbreak") {
        eachGame_mathbreak(para);
    }
    if (game_var.name == "quickcount") {
        eachGame_quickcount(para);
    }
    if (game_var.name == "mathbreak2") {
        eachGame_mathbreak2(para);
    }
}
function shuffle(array) {
    let currentIndex = array.length;
    while (currentIndex != 0) {
        let randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
}
const init = 0;
const totalSeconds = 100;
let current = 0;
let total_length;
function initial_run() {
    const target_ele = document.getElementById("targetObject");
    const target_style = getComputedStyle(target_ele);
    const moving_ele = document.getElementById("movingObject");
    const moving_style = getComputedStyle(moving_ele);
    different_distance = parseFloat(target_style.left) - parseFloat(moving_style.left) + 5;
    const original = parseFloat(moving_style.left);
    eachGame();
    const scoreNumberEle = document.getElementById("scoreNumber");
    if (scoreNumberEle != null) {
        scoreNumberEle.innerHTML = score.toString();
    }
    const scoreDisplay = document.getElementById("scoreNumberDisplay");
    if (scoreDisplay != null) {
        scoreDisplay.innerHTML = score.toString();
    }
}
