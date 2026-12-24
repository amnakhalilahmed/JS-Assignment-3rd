
let currentActivity = "";
let correctAnswer = 0;

function showActivity(activity) {

    currentActivity = activity;

    document.getElementById("game").scrollIntoView({
        behavior: "smooth"
    });

    document.getElementById("result").innerHTML = "";

    if (activity === "counting") {
        document.getElementById("activity-title").innerText =
            "🔢 Counting Practice";
    }

    else if (activity === "tables") {
        document.getElementById("activity-title").innerText =
            "✖️ Multiplication Tables";
    }

    else {
        document.getElementById("activity-title").innerText =
            "➕ Simple Math";
    }

    nextQuestion();
}

function nextQuestion() {

    document.getElementById("answer").value = "";
    document.getElementById("result").innerHTML = "";

    let num1 = Math.floor(Math.random() * 10) + 1;
    let num2 = Math.floor(Math.random() * 10) + 1;

    if (currentActivity === "counting") {

        correctAnswer = num1 + 1;

        document.getElementById("question").innerHTML =
            "What comes after " + num1 + " ?";
    }

    else if (currentActivity === "tables") {

        correctAnswer = num1 * num2;

        document.getElementById("question").innerHTML =
            num1 + " × " + num2 + " = ?";
    }

    else if (currentActivity === "math") {

        correctAnswer = num1 + num2;

        document.getElementById("question").innerHTML =
            num1 + " + " + num2 + " = ?";
    }

}

function checkAnswer() {

    let userAnswer = document.getElementById("answer").value;

    if (userAnswer === "") {
        document.getElementById("result").innerHTML =
            "Please enter your answer!";
        return;
    }

    if (Number(userAnswer) === correctAnswer) {

        document.getElementById("result").innerHTML =
            "🎉 Excellent! Your answer is correct!";

    }

    else {

        document.getElementById("result").innerHTML =
            "❌ Try again! Keep practicing.";

    }

}
