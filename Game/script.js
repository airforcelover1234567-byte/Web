const mscore = document.getElementById("mscore");
const cscore = document.getElementById("cscore");
let my_score = 0;
let cpu_score = 0;

const selection = document.getElementById("picking");
const last = document.getElementById("last");

const button1 = document.getElementById("button1");
const button2 = document.getElementById("button2");
const button3 = document.getElementById("button3");
const startbutton = document.getElementById("startbutton");

function winlose(choice, cpu_choice) {
    switch (choice) {
        case 1:
            switch (cpu_choice) {
                case 1:
                    selection.textContent = "The computer played rock";
                    last.textContent = "Draw";
                    break;
                case 2:
                    selection.textContent = "The computer played paper";
                    last.textContent = "Computer Won";
                    cpu_score++;
                    cscore.textContent = `CPU Score: ${cpu_score}`;
                    break;
                case 3:
                    selection.textContent = "The computer played scissors";
                    last.textContent = "You won";
                    my_score++;
                    mcscore = textContent = `Your Score: ${my_score}`;
                    break;
            }
            break;
        case 2:
            switch (cpu_choice) {
                case 1:
                    selection.textContent = "The computer played rock";
                    last.textContent = "You won";
                    my_score++;
                    mcscore = textContent = `Your Score: ${my_score}`;
                    break;
                case 2:
                    selection.textContent = "The computer played paper";
                    last.textContent = "Draw";
                    break;
                case 3:
                    selection.textContent = "The computer played scissors";
                    last.textContent = "You lost";
                    cpu_score++;
                    mcscore = textContent = `CPU Score: ${cpu_score}`;
                    break;
            }
            break;
        case 3:
            switch (cpu_choice) {
                case 1:
                    selection.textContent = "The computer played rock";
                    last.textContent = "You lost";
                    cpu_score++;
                    cscore = textContent = `CPU Score: ${cpu_Score}`;
                    break;
                case 2:
                    selection.textContent = "The computer played paper";
                    last.textContent = "You won";
                    my_score++;
                    mscore.textContent = `Your Score: ${my_score}`
                    break;
                case 3:
                    selection.textContent = "The computer played scissors";
                    last.textContent = "Draw";
                    break;
            }
    }
}

startbutton.onclick = function () {
    selection.textContent = "Pick the action you want to play";
    let cpu_choice = Math.floor(Math.random() * 3) + 1;
    let detection;

    button1.onclick = function () {
        selection.textContent = "You have played rock";
        detection = 1;
        winlose(detection,cpu_choice);
    }
    button2.onclick = function () {
        selection.textContent = "You have played paper";
        detection = 2;
        winlose(detection,cpu_choice);
    }
    button3.onclick = function () {
        selection.textContent = "You have played scissors";
        detection = 3;
        winlose(detection,cpu_choice);
    }


    let i = 3;
    last.textContent = i;
    const timer = setInterval(function () {
        i--;
        if (detection == 0) {
            last.textContent = "You have not chosen anything";
        }
        if (i >= 0) {
            last.textContent = i;
        }
        else {
            clearInterval(timer);
        }
    }, 1000);
}