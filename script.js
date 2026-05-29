const flashcards = [
    {
        question: "What is HTML?",
        answer: "HTML is used to create web pages."
    },
    {
        question: "What is CSS?",
        answer: "CSS is used for styling web pages."
    },
    {
        question: "What is JavaScript?",
        answer: "JavaScript adds functionality to websites."
    }
];

let currentCard = 0;

const question = document.getElementById("question");
const answer = document.getElementById("answer");

function loadCard() {
    question.textContent = flashcards[currentCard].question;
    answer.textContent = flashcards[currentCard].answer;
    answer.classList.add("hidden");
}

function showAnswer() {
    answer.classList.remove("hidden");
}

function nextCard() {
    currentCard++;

    if (currentCard >= flashcards.length) {
        currentCard = 0;
    }

    loadCard();
}

function previousCard() {
    currentCard--;

    if (currentCard < 0) {
        currentCard = flashcards.length - 1;
    }

    loadCard();
}

loadCard();