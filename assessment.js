const form = document.getElementById("quizform");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let score = 0;

    const answer1 = document.querySelector('input[name="q1"]:checked');

if (answer1 && answer1.value === "8") {
    score++;
}

const answer2 = document.querySelector('input[name="q2"]:checked');

if (answer2 && answer2.value === "8") {
    score++;
}

const answer3 = document.querySelector('input[name="q3"]:checked');

if (answer3 && answer3.value === "12") {
    score++;
}

alert("Your score is: " + score + " / 3");

});