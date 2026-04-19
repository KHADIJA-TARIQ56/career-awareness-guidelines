const sections = [
    {
        title: "Section 1: Logical Thinking & Algorithmic Mindset",
        questions: [
            "I enjoy solving step-by-step logical problems.",
            "I like designing solutions using clear procedures.",
            "I feel confident breaking problems into logical steps.",
            "I enjoy creating flowcharts for complex tasks.",
            "I like improving the efficiency of a solution.",
            "I feel curious about how algorithms work internally.",
            "I enjoy solving competitive programming challenges.",
            "I like optimizing code for better performance.",
            "I feel motivated when solving time-complexity problems.",
            "I enjoy analyzing different algorithmic approaches."
        ]
    },
    {
        title: "Section 2: Coding & Development Interest",
        questions: [
            "I enjoy writing clean and structured code.",
            "I like learning new programming languages.",
            "I feel comfortable debugging long programs.",
            "I enjoy building software from scratch.",
            "I like implementing features based on requirements.",
            "I feel motivated when my program runs successfully.",
            "I enjoy refactoring old code.",
            "I like understanding object-oriented programming concepts.",
            "I feel confident working on large codebases.",
            "I enjoy experimenting with different coding techniques."
        ]
    },
    {
        title: "Section 3: System Design & Architecture",
        questions: [
            "I enjoy planning how different software components connect.",
            "I like designing scalable systems.",
            "I feel curious about distributed systems.",
            "I enjoy thinking about system reliability.",
            "I like designing databases efficiently.",
            "I feel motivated to improve system performance.",
            "I enjoy analyzing system bottlenecks.",
            "I like working on backend architecture.",
            "I feel comfortable designing APIs.",
            "I enjoy planning long-term software structure."
        ]
    },
    {
        title: "Section 4: Debugging & Troubleshooting",
        questions: [
            "I stay calm when software crashes.",
            "I enjoy finding the root cause of bugs.",
            "I like analyzing error logs carefully.",
            "I feel satisfied after fixing difficult issues.",
            "I enjoy testing edge cases.",
            "I like solving unexpected technical problems.",
            "I feel motivated when tracking down hidden bugs.",
            "I enjoy reviewing code for mistakes.",
            "I like identifying memory or performance issues.",
            "I don’t give up easily when debugging complex problems."
        ]
    },
    {
        title: "Section 5: Collaboration & Software Projects",
        questions: [
            "I enjoy working in development teams.",
            "I like participating in code reviews.",
            "I feel comfortable discussing technical ideas.",
            "I enjoy using version control systems.",
            "I like following software development methodologies.",
            "I feel motivated contributing to shared projects.",
            "I enjoy planning tasks with teammates.",
            "I like documenting technical processes.",
            "I feel confident explaining code logic to others.",
            "I enjoy delivering projects within deadlines."
        ]
    },
    {
        title: "Section 6: Continuous Learning & Adaptability",
        questions: [
            "I enjoy learning new technologies regularly.",
            "I like staying updated with programming trends.",
            "I feel curious about emerging software tools.",
            "I enjoy exploring open-source projects.",
            "I like experimenting with new frameworks.",
            "I feel motivated upgrading my technical skills.",
            "I enjoy reading technical documentation.",
            "I like adapting to new programming environments.",
            "I feel confident learning complex systems independently.",
            "I enjoy taking technical challenges."
        ]
    },
    {
        title: "Section 7: Focus, Discipline & Persistence",
        questions: [
            "I can concentrate on coding for long hours.",
            "I stay patient when implementing large features.",
            "I prefer structured workflows.",
            "I enjoy writing detailed technical documentation.",
            "I feel comfortable handling complex requirements.",
            "I like reviewing my own work carefully.",
            "I stay persistent during difficult development phases.",
            "I enjoy finishing what I start.",
            "I feel motivated by long-term projects.",
            "I enjoy continuous improvement in my coding style."
        ]
    }
];


let currentSection = 0;
let currentQuestion = 0;
let totalScore = 0;

function loadQuestion() {
    const section = sections[currentSection];
    const question = section.questions[currentQuestion];

    document.getElementById("sectionTitle").innerText = section.title;
    document.getElementById("questionNumber").innerText = `Question ${currentQuestion + 1} of ${section.questions.length}`;
    document.getElementById("questionText").innerText = question;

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

    if (currentQuestion < sections[currentSection].questions.length) {
        loadQuestion();
    } else {
        showSectionResult();
    }
}

function showSectionResult() {
    let maxScore = sections[currentSection].questions.length * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let analysis = percentage >= 60
        ? "Good interest and potential in cloud engineering 🚀"
        : "Cloud engineering may not be a strong interest.";

    document.getElementById("result").innerHTML = `
        <h3>${sections[currentSection].title} Result</h3>
        <p><strong>Score:</strong> ${percentage}%</p>
        <p><strong>Analysis:</strong> ${analysis}</p>
    `;

    setTimeout(() => {
        currentSection++;
        currentQuestion = 0;
        totalScore = 0;

        if (currentSection < sections.length) {
            loadQuestion();
        } else {
            showFinalResult();
        }
    }, 3000);
}

function prevQuestion() {
    if (currentQuestion > 0) {
        currentQuestion--;
        loadQuestion();
    }
}

function showFinalResult() {
    let maxScore = sections.length * 10 * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let finalAnalysis = percentage >= 60
        ? "You have strong potential and interest in cloud engineering 🚀"
        : "Cloud engineering may not match your current interests.";

    document.getElementById("result").innerHTML = `
        <h2>Final Assessment 🎯</h2>
        <p><strong>Total Score:</strong> ${percentage}%</p>
        <p><strong>Interest Analysis:</strong> ${finalAnalysis}</p>
    `;
}

// Start quiz
loadQuestion();