
/* =================================
   ELECTROLEARN MAIN JAVASCRIPT
================================= */

// MOBILE NAVIGATION

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });

    navLinks.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
        });
    });
}


// HOMEPAGE SEARCH

const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");
const noResults = document.getElementById("noResults");

if (searchInput) {
    searchInput.addEventListener("input", () => {
        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCount = 0;

        cards.forEach(card => {
            const match = card.textContent
                .toLowerCase()
                .includes(searchText);

            card.style.display = match ? "" : "none";

            if (match) visibleCount++;
        });

        noResults.hidden = visibleCount !== 0;
    });
}


// ELECTRONICS TOPIC INFORMATION

const topics = {
    "resistors": {
        title: "Understanding Resistors",
        intro: "Learn how resistors control electric current in electronic circuits.",
        sections: [
            {
                heading: "What is a Resistor?",
                content: "A resistor is a passive electronic component that opposes the flow of electric current. It is used to control current and divide voltage."
            },
            {
                heading: "Unit of Resistance",
                content: "Resistance is measured in Ohms (Ω). Common resistor values include 100Ω, 220Ω, 1kΩ and 10kΩ."
            },
            {
                heading: "Ohm's Law",
                formula: "V = I × R",
                content: "V represents voltage, I represents current and R represents resistance."
            },
            {
                heading: "Applications",
                content: "Resistors are used in LED protection, current limiting, voltage dividers and electronic circuits."
            }
        ]
    },

    "capacitors": {
        title: "Understanding Capacitors",
        intro: "Discover how capacitors store and release electrical energy.",
        sections: [
            {
                heading: "What is a Capacitor?",
                content: "A capacitor is a passive electronic component that stores electrical energy in an electric field."
            },
            {
                heading: "Unit of Capacitance",
                content: "Capacitance is measured in Farads (F). Microfarads (µF) and picofarads (pF) are also commonly used."
            },
            {
                heading: "Capacitance Formula",
                formula: "C = Q / V",
                content: "C is capacitance, Q is electric charge and V is voltage."
            },
            {
                heading: "Applications",
                content: "Capacitors are used in power supply filtering, timing circuits, energy storage and signal coupling."
            }
        ]
    },

    "diodes": {
        title: "Understanding Diodes",
        intro: "Explore semiconductor devices that control the direction of current.",
        sections: [
            {
                heading: "What is a Diode?",
                content: "A diode is a semiconductor device that allows current to flow mainly in one direction."
            },
            {
                heading: "Diode Terminals",
                content: "A basic diode has two terminals called the anode and cathode."
            },
            {
                heading: "Working Principle",
                content: "A diode conducts when forward biased and generally blocks current when reverse biased, within its rated limits."
            },
            {
                heading: "Applications",
                content: "Diodes are used in rectifiers, LED circuits, voltage protection and signal processing."
            }
        ]
    },

    "transistors": {
        title: "Understanding Transistors",
        intro: "Learn about semiconductor devices used for switching and amplification.",
        sections: [
            {
                heading: "What is a Transistor?",
                content: "A transistor is a semiconductor device used to control electrical signals through switching and amplification."
            },
            {
                heading: "Types of Transistors",
                content: "Two major families are Bipolar Junction Transistors (BJT) and Field Effect Transistors (FET)."
            },
            {
                heading: "BJT Terminals",
                content: "A BJT has three terminals: emitter, base and collector."
            },
            {
                heading: "Applications",
                content: "Transistors are used in amplifiers, electronic switches, oscillators and digital circuits."
            }
        ]
    },

    "logic-gates": {
        title: "Understanding Logic Gates",
        intro: "Discover the building blocks of digital electronics.",
        sections: [
            {
                heading: "What are Logic Gates?",
                content: "Logic gates are digital electronic circuits that perform logical operations on binary inputs."
            },
            {
                heading: "Basic Logic Gates",
                content: "The three basic gates are AND, OR and NOT. Other common gates include NAND, NOR, XOR and XNOR."
            },
            {
                heading: "Binary Values",
                content: "Digital logic generally uses two binary states: 0 (LOW) and 1 (HIGH)."
            },
            {
                heading: "Applications",
                content: "Logic gates are used in computers, calculators, processors and digital control systems."
            }
        ]
    },

    "microcontrollers": {
        title: "Understanding Microcontrollers",
        intro: "Explore the small computers that power embedded systems and IoT.",
        sections: [
            {
                heading: "What is a Microcontroller?",
                content: "A microcontroller is a compact integrated circuit containing a processor, memory and input/output peripherals."
            },
            {
                heading: "Main Parts",
                content: "A microcontroller generally contains a CPU, memory, timers and input/output interfaces."
            },
            {
                heading: "Popular Platforms",
                content: "Arduino-compatible boards and ESP32 development boards are popular for learning embedded systems."
            },
            {
                heading: "Applications",
                content: "Microcontrollers are used in IoT devices, robotics, automation and smart appliances."
            }
        ]
    }
};


// TOPIC PAGE RENDERING

const topicContent = document.getElementById("topicContent");

if (topicContent) {
    const params = new URLSearchParams(window.location.search);
    const topicKey = params.get("topic");
    const selectedTopic = topics[topicKey];

    if (selectedTopic) {
        document.title = selectedTopic.title + " | ElectroLearn";

        let html = `
            <p class="section-tag">ELECTRONICS LEARNING</p>
            <h1>${selectedTopic.title}</h1>
            <p class="topic-intro">${selectedTopic.intro}</p>
        `;

        selectedTopic.sections.forEach(section => {
            html += `
                <article class="topic-section">
                    <h2>${section.heading}</h2>
                    ${section.formula
                        ? `<p class="formula">${section.formula}</p>`
                        : ""}
                    <p>${section.content}</p>
                </article>
            `;
        });

        topicContent.innerHTML = html;

    } else {
        topicContent.innerHTML = `
            <h1>Topic Not Found</h1>
            <p class="topic-intro">
                Please select a valid electronics topic.
            </p>
        `;
    }
}


// QUIZ QUESTIONS

const questions = [
    {
        question: "What is the SI unit of resistance?",
        options: ["Volt", "Ohm", "Ampere", "Farad"],
        answer: 1
    },
    {
        question: "Which component stores electrical energy?",
        options: ["Resistor", "Diode", "Capacitor", "Transistor"],
        answer: 2
    },
    {
        question: "Which device allows current mainly in one direction?",
        options: ["Diode", "Resistor", "Capacitor", "Inductor"],
        answer: 0
    },
    {
        question: "How many terminals does a BJT have?",
        options: ["Two", "Three", "Four", "Five"],
        answer: 1
    },
    {
        question: "Which is a basic logic gate?",
        options: ["Resistor", "Capacitor", "AND", "Transformer"],
        answer: 2
    },
    {
        question: "What does ESP32 commonly support?",
        options: ["Only printing", "Wi-Fi and Bluetooth", "Only audio", "None"],
        answer: 1
    },
    {
        question: "What is the formula for Ohm's Law?",
        options: ["V = I × R", "P = V / I", "I = V × R", "R = V × I"],
        answer: 0
    },
    {
        question: "What is the unit of capacitance?",
        options: ["Ohm", "Volt", "Farad", "Watt"],
        answer: 2
    },
    {
        question: "Which gate gives output 1 only when all inputs are 1?",
        options: ["OR", "AND", "NOT", "NOR"],
        answer: 1
    },
    {
        question: "Which transistor terminal controls the BJT?",
        options: ["Emitter", "Collector", "Base", "Drain"],
        answer: 2
    }
];


// QUIZ ENGINE

const questionText = document.getElementById("questionText");
const optionsContainer = document.getElementById("optionsContainer");
const quizProgress = document.getElementById("quizProgress");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const quizResult = document.getElementById("quizResult");
const quizCard = document.getElementById("quizCard");

let currentQuestion = 0;
let score = 0;
let answered = false;

function loadQuestion() {
    if (!questionText) return;

    answered = false;

    const q = questions[currentQuestion];

    quizProgress.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;

    questionText.textContent = q.question;
    feedback.textContent = "";
    nextBtn.disabled = true;

    optionsContainer.innerHTML = "";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");

        button.className = "option-btn";
        button.textContent = option;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        optionsContainer.appendChild(button);
    });

    nextBtn.textContent =
        currentQuestion === questions.length - 1
            ? "View Results"
            : "Next Question →";
}

function checkAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const buttons = optionsContainer.querySelectorAll(".option-btn");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== correctAnswer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctAnswer) {
        score++;
        feedback.textContent = "✓ Correct answer! Well done.";
    } else {
        feedback.textContent =
            "✕ Incorrect. The correct answer is " +
            questions[currentQuestion].options[correctAnswer] + ".";
    }

    nextBtn.disabled = false;
}

if (nextBtn) {
    loadQuestion();

    nextBtn.addEventListener("click", () => {
        if (!answered) return;

        currentQuestion++;

        if (currentQuestion < questions.length) {
            loadQuestion();
        } else {
            showResult();
        }
    });
}

function showResult() {
    quizCard.hidden = true;
    quizResult.hidden = false;

    document.getElementById("scoreText").textContent =
        `${score} / ${questions.length}`;

    let message;

    if (score >= 8) {
        message = "Excellent! You have a strong understanding of electronics.";
    } else if (score >= 5) {
        message = "Good work! Keep practising to improve your knowledge.";
    } else {
        message = "Keep learning! Review the topics and try again.";
    }

    document.getElementById("resultMessage").textContent = message;
}


// RESTART QUIZ

const restartBtn = document.getElementById("restartBtn");

if (restartBtn) {
    restartBtn.addEventListener("click", () => {
        currentQuestion = 0;
        score = 0;

        quizResult.hidden = true;
        quizCard.hidden = false;

        loadQuestion();
    });
}

console.log("⚡ Welcome to ElectroLearn!");
