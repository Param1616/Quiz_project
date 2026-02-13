let quizData = [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks and Text Markup Language"],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: ["font-color", "text-color", "color", "text-style"],
        correct: 2
    },
    {
        question: "What is the correct JavaScript syntax to print 'Hello World' in the console?",
        options: ["print('Hello World')", "console.log('Hello World')", "echo('Hello World')", "System.out.println('Hello World')"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: ["<css>", "<script>", "<style>", "<link>"],
        correct: 2
    },
    {
        question: "How do you create a function in JavaScript?",
        options: ["function myFunction()", "function:myFunction()", "create myFunction()", "def myFunction()"],
        correct: 0
    },
    {
        question: "Which property is used to change the background color in CSS?",
        options: ["bgcolor", "background-color", "color-background", "bg-color"],
        correct: 1
    },
    {
        question: "What is the correct HTML element for the largest heading?",
        options: ["<heading>", "<h6>", "<h1>", "<head>"],
        correct: 2
    },
    {
        question: "Which operator is used to assign a value to a variable in JavaScript?",
        options: ["x", "*", "=", "-"],
        correct: 2
    },
    {
        question: "How do you make text bold in HTML?",
        options: ["<bold>", "<b>", "<strong>", "Both B and C"],
        correct: 3
    },
    {
        question: "What does CSS stand for?",
        options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correct: 1
    }
];

let currentIndex = 0;
let score = 0;
let timeLeft = 90;
let timer;
let selected = null;


function startQuiz() {
    document.getElementById('start-screen').style.display = 'none';
    document.getElementById('quiz-screen').style.display = 'block';
    loadQuestion();
}

function loadQuestion() {
    timeLeft = 90;
    selected = null;
    document.getElementById('next-btn').disabled = true;
    document.getElementById('current-question').innerHTML = currentIndex + 1;
    document.getElementById('question').innerHTML = quizData[currentIndex].question;

    var html = '';
    for (var i = 0; i < 4; i++) {
        html += '<div>';
        html += '<input type="radio" name="quiz-option" value="' + i + '" onclick="selectOption(' + i + ')">';
        html += '<label>' + String.fromCharCode(65 + i) + ') ' + quizData[currentIndex].options[i] + '</label>';
        html += '</div>';
    }
    document.getElementById('options').innerHTML = html;

    document.getElementById('score').innerHTML = 'Score: ' + score + '/' + currentIndex;
    startTimer();
}

function selectOption(index) {
    selected = index;
    document.getElementById('next-btn').disabled = false;
}

function startTimer() {
    clearInterval(timer);
    updateTimer();
    timer = setInterval(function () {
        timeLeft--;
        updateTimer();
        if (timeLeft <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function updateTimer() {
    document.getElementById('timer').innerHTML = 'Timer: ' + timeLeft + 's';
}

function nextQuestion() {
    clearInterval(timer);
    if (selected === quizData[currentIndex].correct) {
        score++;
    }
    currentIndex++;

    if (currentIndex >= quizData.length) {
        showResults();
    } else {
        loadQuestion();
    }
}

function showResults() {
    document.getElementById('quiz-screen').style.display = 'none';
    document.getElementById('results-screen').style.display = 'block';

    var percentage = Math.round((score / quizData.length) * 100);
    document.getElementById('final-score').innerHTML = score + '/' + quizData.length;
    document.getElementById('percentage').innerHTML = percentage + '%';

    var feedback;
    if (percentage >= 70) {
        feedback = 'Good job!';
    } else {
        feedback = 'Keep practicing!';
    }
    document.getElementById('feedback').innerHTML = feedback;
}

function restartQuiz() {
    currentIndex = 0;
    score = 0;
    clearInterval(timer);
    document.getElementById('results-screen').style.display = 'none';
    document.getElementById('start-screen').style.display = 'block';
}
