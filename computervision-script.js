const sections = [
    {
        title: "Section 1: Cloud Infrastructure & Systems Thinking",
        questions: [
            "Do you like understanding how computer systems work?",
            "Do servers and networking concepts interest you?",
            "Do you enjoy managing digital systems?",
            "Do you like learning about system architecture?",
            "Do you think infrastructure is important for technology?",
            "Do you enjoy solving system-related problems?",
            "Do large-scale systems interest you?",
            "Do you want to learn how cloud services operate?",
            "Do you like structured technical environments?",
            "Do you enjoy optimizing system performance?"
        ]
    },
    {
        title: "Section 2: Technical Curiosity & Learning",
        questions: [
            "Are you curious about how technology works?",
            "Do you enjoy learning technical concepts?",
            "Do you like exploring new digital tools?",
            "Do technical challenges interest you?",
            "Do you want to improve technical knowledge?",
            "Do you enjoy experimenting with technology?",
            "Do you like learning computer topics?",
            "Do you believe technology shapes the future?",
            "Do you enjoy understanding technical problems?",
            "Do you like exploring system functionalities?"
        ]
    },
    {
        title: "Section 3: Security & Data Awareness",
        questions: [
            "Do you think data security is important?",
            "Do you care about protecting digital information?",
            "Do privacy issues interest you?",
            "Do you believe secure systems are essential?",
            "Do cybersecurity challenges interest you?",
            "Do you want to learn about secure technologies?",
            "Do you consider safety in digital systems?",
            "Do you think user data should be protected?",
            "Do security problems interest you?",
            "Do you value responsible technology use?"
        ]
    },
    {
        title: "Section 4: Problem Solving in Technology",
        questions: [
            "Do you enjoy solving technical problems?",
            "Do you like finding solutions to challenges?",
            "Do logical thinking help problem solving?",
            "Do technical puzzles interest you?",
            "Do you like improving existing systems?",
            "Do you enjoy troubleshooting issues?",
            "Do problem-solving tasks interest you?",
            "Do you think solutions require logic?",
            "Do you enjoy fixing technical issues?",
            "Do challenges motivate you?"
        ]
    },
    {
        title: "Section 5: Career Interest in Technology",
        questions: [
            "Technology careers excite you?",
            "Do you want to work in technical fields?",
            "Do cloud and computing careers interest you?",
            "Do you see technology as a future career?",
            "Do technical professions appeal to you?",
            "Do you want to build technology solutions?",
            "Do you believe tech careers are valuable?",
            "Do you like working with digital systems?",
            "Do you want to develop technical skills?",
            "Do you see yourself in technology roles?"
        ]
    },
    {
        title: "Section 6: Logical & Structured Thinking",
        questions: [
            "Do you like structured problem solving?",
            "Do logical tasks interest you?",
            "Do you prefer reasoning over guessing?",
            "Do structured approaches help problem solving?",
            "Do step-by-step solutions work best?",
            "Do you enjoy analyzing situations?",
            "Do logical challenges interest you?",
            "Do you think systematically?",
            "Do structured systems appeal to you?",
            "Do you enjoy logical decision making?"
        ]
    },
    {
        title: "Section 7: Future & Technology Mindset",
        questions: [
            "Do you believe technology shapes the future?",
            "Do you think cloud computing is important?",
            "Do you want to work with modern technologies?",
            "Do you believe technology improves lives?",
            "Do digital solutions have value?",
            "Do you want to learn modern skills?",
            "Do technology create opportunities?",
            "Do you believe innovation drives progress?",
            "Do you want to be part of technological growth?",
            "Do you see technology as a career path?"
        ]
    }
];

let currentSection = 0;
let currentQuestion = 0;
let totalScore = 0;

function loadQuestion() {
    if (currentSection >= sections.length) {
        showFinalResult();
        return;
    }

    const section = sections[currentSection];

    if (currentQuestion >= section.questions.length) {
        currentSection++;
        currentQuestion = 0;
        loadQuestion();
        return;
    }

    document.getElementById("sectionTitle").innerText = section.title;
    document.getElementById("questionNumber").innerText = `Question ${currentQuestion + 1} of ${section.questions.length}`;
    document.getElementById("questionText").innerText = section.questions[currentQuestion];

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    ["Hate it", "Dislike it", "Neutral", "Like it"].forEach((opt, index) => {
        optionsDiv.innerHTML += `
        <label>
            <input type="radio" name="option" value="${index}">
            ${opt}
        </label>`;
    });

    document.getElementById("result").innerHTML = "";
}

function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) return;

    totalScore += parseInt(selected.value);

    currentQuestion++;
    loadQuestion();
}

function showFinalResult() {
    let maxScore = sections.length * 10 * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let analysis = percentage >= 60
        ? "Strong potential and interest in technical fields 🚀"
        : "Technical fields may not be a strong interest.";

    document.getElementById("container").innerHTML = `
        <h2>Final Assessment 🎯</h2>
        <p><strong>Score:</strong> ${percentage}%</p>
        <p><strong>Analysis:</strong> ${analysis}</p>
    `;
}

// Start quiz
loadQuestion();