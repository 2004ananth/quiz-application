// =========================
// Fixed Username & Password
// =========================
const FIXED_USERNAME = "admin";
const FIXED_PASSWORD = "1234";

let currentUser = null;
let quiz;

// =========================
// Quiz Class
// =========================
class Quiz {
  constructor(questions, username) {
    this.questions = questions;
    this.index = 0;
    this.score = 0;
    this.timer = 15;
    this.timerId = null;
    this.selectedAnswers = [];
    this.username = username; // store logged-in username
  }

  start() {
    document.getElementById("quiz").classList.remove("hidden");
    document.getElementById("result").classList.add("hidden");
    this.index = 0;
    this.score = 0;
    this.selectedAnswers = [];
    this.showQuestion();
    this.startTimer();
  }

  showQuestion() {
    const q = this.questions[this.index];
    document.getElementById("question").textContent = q.question;

    const choicesDiv = document.getElementById("choices");
    choicesDiv.innerHTML = "";

    q.choices.forEach((choice, i) => {
      const btn = document.createElement("button");
      btn.textContent = choice;
      btn.onclick = () => this.select(i);
      btn.className = "choice-btn";
      choicesDiv.appendChild(btn);
    });

    document.getElementById("feedback").textContent = "";
  }

  select(choiceIndex) {
    const current = this.questions[this.index];
    const feedback = document.getElementById("feedback");

    const choiceBtns = document.querySelectorAll("#choices button");
    choiceBtns.forEach((btn, i) => {
      btn.disabled = true;
      if (i === current.correct) btn.classList.add("correct");
      else if (i === choiceIndex) btn.classList.add("wrong");
    });

    if (choiceIndex === current.correct) {
      feedback.textContent = "Correct!";
      this.score++;
    } else {
      feedback.textContent = "Wrong!";
    }

    this.selectedAnswers.push(choiceIndex);
    clearInterval(this.timerId);
  }

  next() {
    this.index++;
    if (this.index < this.questions.length) {
      this.timer = 15;
      this.showQuestion();
      this.startTimer();
    } else {
      this.finish();
    }
  }

  startTimer() {
    document.getElementById("time").textContent = this.timer;
    this.timerId = setInterval(() => {
      this.timer--;
      document.getElementById("time").textContent = this.timer;
      if (this.timer === 0) {
        this.selectedAnswers.push(undefined);
        clearInterval(this.timerId);
        this.next();
      }
    }, 1000);
  }

  finish() {
    document.getElementById("quiz").classList.add("hidden");
    document.getElementById("result").classList.remove("hidden");

    // Show username in result
    document.getElementById("final-score").textContent =
      `${this.username}, your score is: ${this.score} out of ${this.questions.length}`;

    const review = document.getElementById("review");
    review.innerHTML = "<h3>Answer Review</h3>";
    this.questions.forEach((q, i) => {
      const userAnswer = this.selectedAnswers[i];
      const isCorrect = userAnswer === q.correct;
      const icon = isCorrect ? "✔️" : "❌";

      const div = document.createElement("div");
      div.innerHTML = `
        <strong>${q.question}</strong><br>
        Your answer: ${q.choices[userAnswer] || "Skipped"} ${icon}<br>
        Correct answer: ${q.choices[q.correct]}
      `;
      review.appendChild(div);
    });
  }
}

// =========================
// Questions
// =========================
const allQuestions = {
  general: [
    { question: "What is the capital of India?", choices: ["Delhi", "Mumbai", "Chennai", "Kolkata"], correct: 0 },
    { question: "Which year did India get independence?", choices: ["1942", "1947", "1950", "1965"], correct: 1 },
    { question: "Who is the current Prime Minister of India?", choices: ["Narendra Modi", "Rahul Gandhi", "Manmohan Singh", "Amit Shah"], correct: 0 },
    { question: "Which is the largest state in India by area?", choices: ["Uttar Pradesh", "Maharashtra", "Rajasthan", "Madhya Pradesh"], correct: 2 },
    { question: "What is the national animal of India?", choices: ["Elephant", "Tiger", "Lion", "Leopard"], correct: 1 },
    { question: "In which city is the Taj Mahal located?", choices: ["Jaipur", "Delhi", "Agra", "Lucknow"], correct: 2 },
    { question: "What is the currency of India?", choices: ["Dollar", "Rupee", "Pound", "Euro"], correct: 1 }
  ],
  science: [
    { question: "What is H2O?", choices: ["Oxygen", "Hydrogen", "Water", "Salt"], correct: 2 },
    { question: "Which planet is closest to the sun?", choices: ["Earth", "Venus", "Mercury", "Mars"], correct: 2 },
    { question: "What gas do plants absorb from the atmosphere?", choices: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], correct: 1 },
    { question: "Which organ pumps blood in the human body?", choices: ["Lungs", "Brain", "Liver", "Heart"], correct: 3 },
    { question: "What force pulls objects toward Earth?", choices: ["Magnetism", "Electricity", "Gravity", "Friction"], correct: 2 },
    { question: "What part of the plant conducts photosynthesis?", choices: ["Root", "Leaf", "Stem", "Flower"], correct: 1 },
    { question: "Which vitamin is produced when sunlight hits the skin?", choices: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"], correct: 3 }
  ]
};

// =========================
// Event Listeners
// =========================

// Start button
document.getElementById("start-btn").onclick = () => {
  const category = document.getElementById("categorySelect").value;
  if (!category || !allQuestions[category]) {
    alert("Please select a valid category.");
    return;
  }
  quiz = new Quiz(allQuestions[category], currentUser);
  quiz.start();
};

// Next button
document.getElementById("next-btn").onclick = () => {
  if (quiz) quiz.next();
};

// Login button
document.getElementById("login-btn").onclick = () => {
  const user = document.getElementById("username").value.trim();
  const pass = document.getElementById("password").value.trim();
  const loginMsg = document.getElementById("login-msg");

  if (user === FIXED_USERNAME && pass === FIXED_PASSWORD) {
    currentUser = user;
    loginMsg.textContent = "";
    document.getElementById("login-section").classList.add("hidden");
    document.getElementById("quiz-section").classList.remove("hidden");
  } else {
    loginMsg.textContent = "❌ Invalid username or password.";
  }
};
