const quizData = [{
        question: "What is the correct way to declare a variable in PHP?",
        a: "var $name = 'Ali';",
        b: "$name = 'Ali';",
        c: "string name = 'Ali';",
        d: "variable name = 'Ali';",
        correct: "b",
    },
    {
        question: "Which loop is guaranteed to execute at least once?",
        a: "for loop",
        b: "while loop",
        c: "do...while loop",
        d: "foreach loop",
        correct: "c",
    },
    {
        question: "Which symbol is used to start a single-line comment in JavaScript?",
        a: "/*",
        b: "#",
        c: "//",
        d: "<!--  --!>",
        correct: "c",
    },
    {
        question: "RGBA stands for?",
        a: "Red Green Blue All",
        b: "Red Green Blue & Alpha",
        c: "Reccon Green Blue Alpha",
        d: "N.O.A",
        correct: "b",
    }
];

let index = 0;
let correct = 0;
let incorrect = 0;
let total = quizData.length;

function loadQuestion() {
    if (index === total) {
        quizEnd();
        return;
    }

    reset();

    let data = quizData[index];

    $("#questionBox").html(`${index + 1}) ${data.question}`);

    $("input[type='radio']").eq(0).next().text(data.a);
    $("input[type='radio']").eq(1).next().text(data.b);
    $("input[type='radio']").eq(2).next().text(data.c);
    $("input[type='radio']").eq(3).next().text(data.d);

    startTimer();
}

function getAnswer() {
    return $("input[type='radio']:checked").val();
}

function reset() {
    $("input[type='radio']").prop("checked", false);
}

function quizEnd() {
     clearInterval(timer);

    $(".container").html(`
        <div class="col">
            <h3 class="w-100">
                Hii, you've scored ${correct} / ${total}
            </h3>
        </div>
    `);
}

$("#submit").click(function () {

    let ans = getAnswer();

    if (!ans) {
        $("#empt").show(400);
        return;
    }

    clearInterval(timer);

    let data = quizData[index];

    if (ans === data.correct) {
        correct++;

        $("#crt").show(400);

    } else {
        incorrect++;

        let correctOption = data[data.correct];

        $("#wrg").show(400);
    }

    index++;
    loadQuestion();
});

$(document).ready(function () {
    loadQuestion();
});



$(document).ready(function () {
    $(".close").click(function () {
        $("#empt").hide(800);
    });
});

$(document).ready(function () {
    $(".close").click(function () {
        $("#wrg").hide(800);
    });
});

$(document).ready(function () {
    $(".close").click(function () {
        $("#crt").hide(800);
    });
});

let timeLeft = 30;
let timer;

function startTimer() {

    clearInterval(timer);

    timeLeft = 30;
    $("#timer").text("Time Left: " + timeLeft + "s ");

    timer = setInterval(function () {

        timeLeft--;

        $("#timer").text("Time Left: " + timeLeft + "s");

        if (timeLeft <= 0) {

            clearInterval(timer);

            incorrect++;

            index++;

            loadQuestion();
        }

    }, 1000);
}