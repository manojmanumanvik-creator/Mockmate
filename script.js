// ==========================================
// MOCKMATE - MAIN JAVASCRIPT
// ==========================================

// 1. QUESTION BANK WITH IDEAL ANSWERS

const questionBank = {
  frontend: [
    {
      question: "What is HTML?",
      answer: "HTML stands for HyperText Markup Language. It is the standard markup language used to structure content on web pages, such as headings, paragraphs, images and links.",
      explanation: "HTML creates the structure of a webpage. It is not a programming language; it is a markup language.",
      tip: "Remember: HTML = Structure, CSS = Styling, JavaScript = Interactivity."
    },
    {
      question: "What is CSS?",
      answer: "CSS stands for Cascading Style Sheets. It is used to style HTML elements, control colours, fonts, spacing, layouts and responsive designs.",
      explanation: "CSS controls how a website looks and how its elements are arranged.",
      tip: "Learn the difference between inline, internal and external CSS."
    },
    {
      question: "What is JavaScript?",
      answer: "JavaScript is a programming language used to make web pages interactive. It can respond to user actions, validate forms and update webpage content dynamically.",
      explanation: "JavaScript adds behaviour and interactivity to websites.",
      tip: "Learn variables, functions, arrays, objects and DOM manipulation."
    },
    {
      question: "What is the DOM?",
      answer: "DOM stands for Document Object Model. It represents an HTML document as a tree of objects that JavaScript can access and modify.",
      explanation: "The DOM allows JavaScript to change webpage content, styles and elements.",
      tip: "Practice document.getElementById() and querySelector()."
    },
    {
      question: "What is responsive web design?",
      answer: "Responsive web design is an approach to building websites that adapt their layout to different screen sizes, such as mobile phones, tablets and desktops.",
      explanation: "Responsive websites provide a good experience across different devices.",
      tip: "Learn CSS media queries, flexible layouts and CSS Grid."
    }
  ],

  python: [
    {
      question: "What is Python?",
      answer: "Python is a high-level, interpreted, general-purpose programming language known for its readable syntax and wide range of applications.",
      explanation: "Python is used in web development, automation, data science, AI and many other areas.",
      tip: "Remember that Python is popular because its syntax is relatively easy to read."
    },
    {
      question: "What are Python data types?",
      answer: "Common Python data types include int, float, str, bool, list, tuple, set and dict.",
      explanation: "Data types describe the kind of value stored in a variable.",
      tip: "Practice identifying the data type using type()."
    },
    {
      question: "What is a list in Python?",
      answer: "A list is an ordered, mutable collection that can store multiple values. Lists are created using square brackets.",
      explanation: "Mutable means that list items can be changed after the list is created.",
      tip: "Practice append(), remove(), pop() and indexing."
    },
    {
      question: "What is the difference between a list and a tuple?",
      answer: "A list is mutable, meaning its elements can be changed. A tuple is immutable, meaning its elements cannot be changed after creation.",
      explanation: "Lists use square brackets, while tuples commonly use parentheses.",
      tip: "Remember: List = changeable; Tuple = unchangeable."
    },
    {
      question: "What is a function in Python?",
      answer: "A function is a reusable block of code designed to perform a particular task. Functions are defined using the def keyword.",
      explanation: "Functions help organize code and avoid unnecessary repetition.",
      tip: "Practice defining functions with parameters and return values."
    }
  ],

  java: [
    {
      question: "What is Java?",
      answer: "Java is a high-level, class-based, object-oriented programming language designed to be portable across platforms that support the Java Virtual Machine.",
      explanation: "Java programs are commonly compiled into bytecode that runs on the JVM.",
      tip: "Remember the idea: Write Once, Run Anywhere."
    },
    {
      question: "What is JVM?",
      answer: "JVM stands for Java Virtual Machine. It executes Java bytecode and provides the runtime environment for Java programs.",
      explanation: "The JVM helps Java programs run on different operating systems.",
      tip: "Study the difference between JVM, JRE and JDK."
    },
    {
      question: "What is object-oriented programming?",
      answer: "Object-oriented programming is a programming approach based on objects and classes. Its main concepts include encapsulation, inheritance, polymorphism and abstraction.",
      explanation: "OOP organizes programs into reusable objects that combine data and behaviour.",
      tip: "Understand all four OOP pillars with simple examples."
    },
    {
      question: "What is inheritance in Java?",
      answer: "Inheritance is an OOP concept in which one class acquires accessible properties and methods from another class. Java uses the extends keyword for class inheritance.",
      explanation: "Inheritance supports code reuse and helps create relationships between classes.",
      tip: "Practice with a parent class Animal and a child class Dog."
    },
    {
      question: "What is the difference between JDK and JRE?",
      answer: "JDK stands for Java Development Kit and includes tools needed to develop Java programs. JRE stands for Java Runtime Environment and provides the environment needed to run Java programs.",
      explanation: "JDK is used for development; JRE provides runtime components.",
      tip: "Remember: JDK includes development tools; JRE is for running applications."
    }
  ],

  hr: [
    {
      question: "Tell me about yourself.",
      answer: "My name is [Your Name]. I am a Computer Engineering diploma student interested in technology and software development. I enjoy learning new skills, solving problems and improving my communication. I am looking forward to gaining practical experience and growing professionally.",
      explanation: "An introduction should briefly cover your education, interests, skills and career direction.",
      tip: "Keep your introduction clear, relevant and around 30–60 seconds."
    },
    {
      question: "What are your strengths?",
      answer: "My strengths include willingness to learn, patience, problem-solving and adaptability. I try to understand a task properly and complete it responsibly.",
      explanation: "Mention strengths that you can support with real examples.",
      tip: "Choose two or three genuine strengths and explain how you use them."
    },
    {
      question: "Why should we hire you?",
      answer: "I am eager to learn, open to feedback and willing to work responsibly. I can bring a positive attitude and a commitment to improving my technical and communication skills.",
      explanation: "Employers want to understand what you can contribute and how you approach learning.",
      tip: "Connect your skills and attitude to the requirements of the role."
    },
    {
      question: "How do you handle challenges?",
      answer: "I first understand the problem, divide it into smaller tasks, consider possible solutions and try the most suitable approach. If necessary, I ask for guidance and learn from the experience.",
      explanation: "This answer demonstrates problem-solving and a willingness to learn.",
      tip: "Give a real example whenever possible."
    },
    {
      question: "Where do you see yourself in five years?",
      answer: "I see myself as a skilled professional with strong technical knowledge, practical experience and better communication skills. I hope to take on greater responsibilities and continue learning.",
      explanation: "Show ambition while keeping your answer realistic and connected to your career.",
      tip: "Focus on growth, skills and contribution rather than only job titles."
    }
  ]
};


// 2. APPLICATION STATE

let currentRole = "frontend";
let currentQuestions = [];
let currentQuestionIndex = 0;
let currentAnswers = [];
let currentDifficulty = "Beginner";
let currentMode = "text";

let timerSeconds = 120;
let timerInterval = null;

let cameraStream = null;
let microphoneStream = null;

let interviewStartedAt = null;


// 3. PAGE NAVIGATION

function showPage(pageId, clickedButton = null) {

  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const selectedPage = document.getElementById(pageId);

  if (!selectedPage) {
    console.error("Page not found:", pageId);
    return;
  }

  selectedPage.classList.add("active");

  document.querySelectorAll(".nav-btn").forEach(button => {
    button.classList.remove("active");
  });

  const activeButton = clickedButton ||
    document.querySelector(`.nav-btn[data-page="${pageId}"]`);

  if (activeButton) {
    activeButton.classList.add("active");
  }

  if (pageId !== "interview") {
    stopMedia();
  }

  if (pageId === "dashboard") {
    updateDashboard();
  }

  if (pageId === "history") {
    updateHistory();
  }

  window.scrollTo({ top: 0, behavior: "smooth" });
}


// 4. CATEGORY SELECTION

function selectRole(role) {

  if (!questionBank[role]) {
    alert("Category not found!");
    return;
  }

  currentRole = role;

  document.getElementById("roleSelect").value = role;

  showPage("setup");
}


// 5. START INTERVIEW

function startInterview() {

  currentRole = document.getElementById("roleSelect").value;

  currentDifficulty =
    document.getElementById("difficultySelect").value;

  currentMode = document.querySelector(
    'input[name="interviewMode"]:checked'
  ).value;

  const count = Number(
    document.getElementById("questionCount").value
  );

  const availableQuestions = questionBank[currentRole];

  currentQuestions = availableQuestions.slice(0, count);

  currentQuestionIndex = 0;
  currentAnswers = [];

  interviewStartedAt = new Date();

  clearInterval(timerInterval);
  stopMedia();

  document.getElementById("interviewTitle").textContent =
    getRoleName(currentRole) + " Interview";

  document.getElementById("difficultyLabel").textContent =
    currentDifficulty;

  document.getElementById("videoCard").style.display =
    currentMode === "video" ? "block" : "none";

  showPage("interview");

  showQuestion();
}


// 6. ROLE NAME

function getRoleName(role) {

  const names = {
    frontend: "Frontend Development",
    python: "Python",
    java: "Java",
    hr: "HR & Communication"
  };

  return names[role] || role;
}


// 7. SHOW QUESTION

function showQuestion() {

  const question = currentQuestions[currentQuestionIndex];

  if (!question) {
    finishInterview(false);
    return;
  }

  document.getElementById("questionText").textContent =
    question.question;

  document.getElementById("answerInput").value = "";

  document.getElementById("questionProgress").textContent =
    `Question ${currentQuestionIndex + 1} of ${currentQuestions.length}`;

  const percentage =
    ((currentQuestionIndex + 1) / currentQuestions.length) * 100;

  document.getElementById("progressBar").style.width =
    percentage + "%";

  const nextButton = document.getElementById("nextBtn");

  nextButton.textContent =
    currentQuestionIndex === currentQuestions.length - 1
      ? "Finish Interview ✓"
      : "Next question →";

  startTimer();
}


// 8. TIMER

function startTimer() {

  clearInterval(timerInterval);

  timerSeconds = 120;

  updateTimerDisplay();

  timerInterval = setInterval(() => {

    timerSeconds--;

    updateTimerDisplay();

    if (timerSeconds <= 0) {
      saveCurrentAnswer();
      moveToNextQuestion();
    }

  }, 1000);
}


function updateTimerDisplay() {

  const minutes = Math.floor(timerSeconds / 60);
  const seconds = timerSeconds % 60;

  document.getElementById("timer").textContent =
    String(minutes).padStart(2, "0") +
    ":" +
    String(seconds).padStart(2, "0");
}


// 9. SAVE ANSWER

function saveCurrentAnswer() {

  const question = currentQuestions[currentQuestionIndex];

  if (!question) return;

  const userAnswer =
    document.getElementById("answerInput").value.trim();

  currentAnswers[currentQuestionIndex] = {
    question: question.question,
    userAnswer: userAnswer,
    idealAnswer: question.answer,
    explanation: question.explanation,
    tip: question.tip
  };
}


// 10. NEXT QUESTION

function nextQuestion() {

  saveCurrentAnswer();

  moveToNextQuestion();
}


function moveToNextQuestion() {

  clearInterval(timerInterval);

  currentQuestionIndex++;

  if (currentQuestionIndex >= currentQuestions.length) {
    finishInterview(false);
  } else {
    showQuestion();
  }
}


// 11. SKIP QUESTION

function skipQuestion() {

  saveCurrentAnswer();

  moveToNextQuestion();
}


// 12. FINISH INTERVIEW

function finishInterview(wasManual = false) {

  clearInterval(timerInterval);

  stopMedia();

  // Save any current answer if the interview was ended manually.
  if (wasManual && currentQuestionIndex < currentQuestions.length) {
    saveCurrentAnswer();
  }

  const answered = currentAnswers.filter(
    item => item && item.userAnswer.length > 0
  ).length;

  const total = currentQuestions.length;

  const score = total > 0
    ? Math.round((answered / total) * 100)
    : 0;

  const historyItem = {
    id: Date.now(),
    role: currentRole,
    roleName: getRoleName(currentRole),
    difficulty: currentDifficulty,
    mode: currentMode,
    total: total,
    answered: answered,
    score: score,
    date: new Date().toLocaleString(),
    answers: currentQuestions.map((question, index) => {
      return currentAnswers[index] || {
        question: question.question,
        userAnswer: "",
        idealAnswer: question.answer,
        explanation: question.explanation,
        tip: question.tip
      };
    })
  };

  const history = getHistory();

  history.unshift(historyItem);

  localStorage.setItem(
    "mockmateHistory",
    JSON.stringify(history.slice(0, 50))
  );

  showResults(historyItem);
}


// 13. SHOW RESULTS

function showResults(result) {

  document.getElementById("resultTotal").textContent =
    result.total;

  document.getElementById("resultAnswered").textContent =
    result.answered;

  document.getElementById("resultScore").textContent =
    result.score + "%";

  const review = document.getElementById("answerReview");

  review.replaceChildren();

  result.answers.forEach((item, index) => {

    const card = document.createElement("article");
    card.className = "answer-card";

    const title = document.createElement("h3");
    title.textContent = `${index + 1}. ${item.question}`;

    const yourLabel = document.createElement("span");
    yourLabel.className = "answer-label your-answer-label";
    yourLabel.textContent = "YOUR ANSWER";

    const yourAnswer = document.createElement("p");
    yourAnswer.className = "answer-content";
    yourAnswer.textContent =
      item.userAnswer || "You skipped this question.";

    const idealLabel = document.createElement("span");
    idealLabel.className = "answer-label ideal-answer-label";
    idealLabel.textContent = "IDEAL ANSWER";

    const idealAnswer = document.createElement("p");
    idealAnswer.className = "answer-content ideal-answer";
    idealAnswer.textContent = item.idealAnswer;

    const explanationLabel = document.createElement("span");
    explanationLabel.className = "answer-label explanation-label";
    explanationLabel.textContent = "EXPLANATION";

    const explanation = document.createElement("p");
    explanation.className = "answer-content";
    explanation.textContent = item.explanation;

    const tip = document.createElement("div");
    tip.className = "learning-tip";
    tip.textContent = "Learning tip: " + item.tip;

    card.append(
      title,
      yourLabel,
      yourAnswer,
      idealLabel,
      idealAnswer,
      explanationLabel,
      explanation,
      tip
    );

    review.appendChild(card);
  });

  showPage("result");
}


// 14. HISTORY STORAGE

function getHistory() {

  try {
    return JSON.parse(
      localStorage.getItem("mockmateHistory") || "[]"
    );
  } catch (error) {
    return [];
  }
}


// 15. DASHBOARD

function updateDashboard() {

  const history = getHistory();

  const totalInterviews = history.length;

  const totalQuestions = history.reduce(
    (sum, item) => sum + item.total,
    0
  );

  const averageScore = totalInterviews
    ? Math.round(
        history.reduce((sum, item) => sum + item.score, 0) /
        totalInterviews
      )
    : 0;

  document.getElementById("totalInterviews").textContent =
    totalInterviews;

  document.getElementById("totalQuestions").textContent =
    totalQuestions;

  document.getElementById("averageScore").textContent =
    averageScore + "%";

  const recent = document.getElementById("recentInterviews");

  recent.replaceChildren();

  if (!history.length) {
    recent.innerHTML =
      '<div class="empty-state">No interviews yet. Start your first practice session!</div>';
    return;
  }

  history.slice(0, 3).forEach(item => {
    recent.appendChild(createHistoryCard(item));
  });
}


// 16. HISTORY PAGE

function updateHistory() {

  const history = getHistory();

  const container = document.getElementById("historyList");

  container.replaceChildren();

  if (!history.length) {
    container.innerHTML =
      '<div class="empty-state">Your interview history will appear here.</div>';
    return;
  }

  history.forEach(item => {
    container.appendChild(createHistoryCard(item));
  });
}


function createHistoryCard(item) {

  const card = document.createElement("div");
  card.className = "history-item";

  const left = document.createElement("div");

  const title = document.createElement("strong");
  title.textContent = item.roleName;

  const details = document.createElement("p");
  details.textContent =
    `${item.date} · ${item.difficulty} · ${item.answered}/${item.total} answered`;

  left.append(title, details);

  const score = document.createElement("strong");
  score.textContent = item.score + "%";

  card.append(left, score);

  return card;
}


// 17. CAMERA

async function enableCamera() {

  if (!navigator.mediaDevices?.getUserMedia) {
    alert("Camera access requires HTTPS or localhost. Open MockMate using Live Server.");
    return;
  }

  try {

    cameraStream = await navigator.mediaDevices.getUserMedia({
      video: true
    });

    const video = document.getElementById("cameraVideo");

    video.srcObject = cameraStream;
    video.style.display = "block";

    document.getElementById("cameraPlaceholder").style.display =
      "none";

  } catch (error) {
    alert("Camera permission was not granted or the camera is unavailable.");
  }
}


// 18. MICROPHONE

async function enableMicrophone() {

  if (!navigator.mediaDevices?.getUserMedia) {
    alert("Microphone access requires HTTPS or localhost.");
    return;
  }

  try {

    microphoneStream = await navigator.mediaDevices.getUserMedia({
      audio: true
    });

    alert("Microphone permission enabled!");

  } catch (error) {
    alert("Microphone permission was not granted or the microphone is unavailable.");
  }
}


// 19. STOP CAMERA AND MICROPHONE

function stopMedia() {

  if (cameraStream) {
    cameraStream.getTracks().forEach(track => track.stop());
    cameraStream = null;
  }

  if (microphoneStream) {
    microphoneStream.getTracks().forEach(track => track.stop());
    microphoneStream = null;
  }

  const video = document.getElementById("cameraVideo");

  if (video) {
    video.srcObject = null;
    video.style.display = "none";
  }

  const placeholder = document.getElementById("cameraPlaceholder");

  if (placeholder) {
    placeholder.style.display = "block";
  }
}


// 20. AI HELPER

async function askAI() {

  const input = document.getElementById("aiQuestion");
  const messages = document.getElementById("chatMessages");
  const button = document.getElementById("askButton");

  const question = input.value.trim();

  if (!question) {
    alert("Please enter a question!");
    return;
  }

  addChatMessage(question, "user-message");

  input.value = "";
  button.disabled = true;
  button.textContent = "Thinking...";

  const loading = addChatMessage(
    "MockMate AI is thinking...",
    "ai-message"
  );

  try {

    const response = await fetch("http://127.0.0.1:5000/ask", {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        question: question,
        category: currentRole
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed.");
    }

    loading.textContent = data.answer;

  } catch (error) {

    loading.textContent =
      "Unable to connect to MockMate AI. Make sure your Python backend is running. Details: " +
      error.message;

  } finally {

    button.disabled = false;
    button.textContent = "Ask AI →";

    messages.scrollTop = messages.scrollHeight;
  }
}


// 21. CHAT MESSAGE CREATION

function addChatMessage(message, className) {

  const messages = document.getElementById("chatMessages");

  const element = document.createElement("div");

  element.className = className;
  element.textContent = message;

  messages.appendChild(element);

  messages.scrollTop = messages.scrollHeight;

  return element;
}


// 22. ENTER KEY FOR AI CHAT

document.getElementById("aiQuestion").addEventListener(
  "keydown",
  function(event) {

    if (event.key === "Enter") {
      askAI();
    }

  }
);


// 23. INITIALIZE APP

updateDashboard();
showPage("dashboard");