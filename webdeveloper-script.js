const sections = [
    {
        title: "Section 1: Interest in Designing Websites",
        questions: [
            "I enjoy designing layouts for websites.",
            "I like choosing colors and fonts for digital interfaces.",
            "I feel excited when creating visually appealing web pages.",
            "I enjoy arranging elements properly on a screen.",
            "I like improving the look of a messy webpage.",
            "I feel motivated when designing landing pages.",
            "I enjoy working with website themes and templates.",
            "I like customizing website appearance using CSS.",
            "I feel satisfied when a website looks clean and modern.",
            "I enjoy experimenting with new web design styles."
        ]
    },
    {
        title: "Section 2: Frontend Development Interest",
        questions: [
            "I enjoy writing HTML structure for web pages.",
            "I like styling web elements using CSS.",
            "I feel comfortable using JavaScript for interactivity.",
            "I enjoy creating buttons, forms, and navigation bars.",
            "I like making websites responsive for mobile devices.",
            "I enjoy testing how a webpage behaves on different screens.",
            "I feel excited when animations work smoothly.",
            "I like fixing alignment and spacing issues.",
            "I enjoy using browser developer tools.",
            "I feel motivated to improve user experience."
        ]
    },
    {
        title: "Section 3: Backend & Logic Handling",
        questions: [
            "I enjoy working with server-side logic.",
            "I like handling user data securely.",
            "I feel curious about how websites store information.",
            "I enjoy connecting websites to databases.",
            "I like building login and authentication systems.",
            "I feel comfortable managing APIs.",
            "I enjoy writing code that runs behind the scenes.",
            "I like debugging server errors.",
            "I feel motivated when solving backend performance issues.",
            "I enjoy learning how hosting and deployment work."
        ]
    },
    {
        title: "Section 4: Problem Solving in Web Projects",
        questions: [
            "I stay calm when a website feature breaks.",
            "I enjoy debugging JavaScript errors.",
            "I like analyzing why a webpage is not loading properly.",
            "I feel confident fixing broken layouts.",
            "I enjoy searching for solutions online.",
            "I like testing multiple solutions for one issue.",
            "I feel satisfied after fixing technical bugs.",
            "I enjoy optimizing website speed.",
            "I like identifying security weaknesses.",
            "I don’t give up easily when facing coding issues."
        ]
    },
    {
        title: "Section 5: Creativity & User Experience",
        questions: [
            "I enjoy thinking about how users interact with websites.",
            "I like improving navigation flow.",
            "I feel motivated to create smooth user journeys.",
            "I enjoy reducing unnecessary clicks for users.",
            "I like designing simple and intuitive interfaces.",
            "I feel curious about user behavior patterns.",
            "I enjoy conducting small usability improvements.",
            "I like making websites accessible for everyone.",
            "I feel satisfied when users find a website easy to use.",
            "I enjoy combining creativity with functionality."
        ]
    },
    {
        title: "Section 6: Technical Curiosity & Tools",
        questions: [
            "I am interested in learning web frameworks.",
            "I enjoy exploring new web technologies.",
            "I like experimenting with development tools.",
            "I feel motivated to learn version control systems.",
            "I enjoy understanding how browsers render pages.",
            "I like keeping up with web development trends.",
            "I enjoy using code editors and extensions.",
            "I feel curious about website performance optimization tools.",
            "I enjoy learning about web security practices.",
            "I like trying new coding approaches."
        ]
    },
    {
        title: "Section 7: Patience, Focus & Project Building",
        questions: [
            "I can work for hours building a website feature.",
            "I stay patient while fixing small design details.",
            "I prefer completing a project step by step.",
            "I enjoy long-term web projects.",
            "I feel comfortable working independently on coding tasks.",
            "I like organizing project files properly.",
            "I stay focused while writing long blocks of code.",
            "I enjoy reviewing and improving my own code.",
            "I feel motivated to complete full-stack projects.",
            "I enjoy seeing a website fully functional after development."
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