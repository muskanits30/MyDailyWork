let quizData = JSON.parse(localStorage.getItem("quizData")) || [
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlinks Text Management Language"],
        correct: 0
    },
    {
        question: "Which language is used for styling web pages?",
        options: ["HTML", "JQuery", "CSS", "XML"],
        correct: 2
    },
    {
        question: "Which language is used for web development logic?",
        options: ["Python", "JavaScript", "C++", "Java"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

function loadQuestion() {
    const questionElement = document.getElementById("question");
    const optionsElement = document.getElementById("options");
    const progress = document.getElementById("progress");
    progress.innerText = "Question " + (currentQuestion + 1) + " / " + quizData.length;

    questionElement.innerText = quizData[currentQuestion].question;
    optionsElement.innerHTML = "";

    quizData[currentQuestion].options.forEach((option, index) => {
        const button = document.createElement("button");
        button.innerText = option;
        button.classList.add("option-btn");
        button.onclick = () => selectAnswer(index);
        optionsElement.appendChild(button);
    });
}

function selectAnswer(index) {

    const buttons = document.querySelectorAll(".option-btn");

    buttons.forEach((btn, i) => {

        if (i === quizData[currentQuestion].correct) {
            btn.style.backgroundColor = "lightgreen";  // correct answer
        }

        if (i === index && i !== quizData[currentQuestion].correct) {
            btn.style.backgroundColor = "salmon";  // wrong answer
        }

        btn.disabled = true;
    });

    if (index === quizData[currentQuestion].correct) {
        score++;
    }
}


function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        localStorage.setItem("score", score);
        window.location.href = "result.html";
    }
}

loadQuestion();

function saveQuiz(){

let question = document.getElementById("questionInput").value;
let option1 = document.getElementById("option1").value;
let option2 = document.getElementById("option2").value;
let option3 = document.getElementById("option3").value;
let option4 = document.getElementById("option4").value;
let correct = document.getElementById("correctAnswer").value;

let newQuestion = {
    question: question,
    options: [option1, option2, option3, option4],
    correct: Number(correct)
};

// get existing quizzes
let savedQuiz = JSON.parse(localStorage.getItem("quizData")) || [];

// add new quiz
savedQuiz.push(newQuestion);

// save back to localStorage
localStorage.setItem("quizData", JSON.stringify(savedQuiz));

alert("Question Added Successfully!");

}



function loadQuizList(){

let quizList = document.getElementById("quizList");

let savedQuiz = JSON.parse(localStorage.getItem("quizData")) || [];

quizList.innerHTML = "";

if(savedQuiz.length === 0){
quizList.innerHTML = "<li>No quizzes available</li>";
return;
}

savedQuiz.forEach((quiz) => {

let li = document.createElement("li");

li.innerText = quiz.question;

quizList.appendChild(li);

});

}