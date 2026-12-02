// Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "Paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "Mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who wrote the play Hamlet?",
        answer: "William Shakespeare"
    },
    {
        question: "Which language is used for web development?",
        answer: "JavaScript"
    }
];

// Function to run the quiz
function runQuiz() {

    // Initialize score
    let score = 0;

    // Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // Normalize user input
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer.toLowerCase().trim()) {

            score++;
            alert("Correct! Well done.");

        } else {

            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Display final score
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();