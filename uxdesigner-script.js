const sections = [
    {
        title: "Section 1: Empathy & User Understanding",
        questions: [
            "I enjoy understanding how people feel while using a product.",
            "I like observing how users interact with digital platforms.",
            "I feel curious about why users struggle with certain apps.",
            "I enjoy listening to feedback from users.",
            "I like putting myself in the user's position.",
            "I feel motivated to improve user comfort.",
            "I enjoy analyzing user complaints.",
            "I like conducting informal interviews to understand needs.",
            "I feel satisfied when users have a smooth experience.",
            "I enjoy identifying emotional reactions during product use."
        ]
    },
    {
        title: "Section 2: Research & Investigation",
        questions: [
            "I enjoy conducting surveys to gather opinions.",
            "I like studying user behavior patterns.",
            "I feel comfortable analyzing research findings.",
            "I enjoy asking questions to discover hidden problems.",
            "I like comparing user responses.",
            "I feel motivated to test assumptions before making decisions.",
            "I enjoy creating research questions.",
            "I like organizing research data clearly.",
            "I feel curious about usability testing results.",
            "I enjoy drawing conclusions from observations."
        ]
    },
    {
        title: "Section 3: Wireframing & Prototyping",
        questions: [
            "I enjoy sketching interface ideas on paper.",
            "I like designing low-fidelity wireframes.",
            "I feel excited when building interactive prototypes.",
            "I enjoy planning screen layouts.",
            "I like arranging elements logically on a screen.",
            "I feel motivated when creating user flows.",
            "I enjoy turning ideas into visual mockups.",
            "I like refining interface structure step by step.",
            "I feel comfortable experimenting with layout variations.",
            "I enjoy improving prototypes after feedback."
        ]
    },
    {
        title: "Section 4: Problem Solving & Usability",
        questions: [
            "I enjoy simplifying complicated systems.",
            "I like removing unnecessary steps from processes.",
            "I feel satisfied when something becomes easier to use.",
            "I enjoy identifying friction points in user journeys.",
            "I like testing whether instructions are clear.",
            "I feel motivated to reduce confusion in interfaces.",
            "I enjoy finding ways to make navigation intuitive.",
            "I like analyzing where users drop off.",
            "I feel comfortable redesigning something that doesn’t work well.",
            "I enjoy optimizing task completion speed."
        ]
    },
    {
        title: "Section 5: Creativity & Visual Thinking",
        questions: [
            "I enjoy brainstorming multiple design ideas.",
            "I like exploring different layout possibilities.",
            "I feel motivated when combining creativity with structure.",
            "I enjoy experimenting with spacing and hierarchy.",
            "I like creating mood boards.",
            "I feel excited when ideas turn into visual concepts.",
            "I enjoy balancing simplicity and aesthetics.",
            "I like thinking about typography impact.",
            "I feel comfortable generating innovative solutions.",
            "I enjoy transforming abstract ideas into clear visuals."
        ]
    },
    {
        title: "Section 6: Collaboration & Communication",
        questions: [
            "I enjoy working with developers and stakeholders.",
            "I like presenting design ideas clearly.",
            "I feel comfortable explaining design decisions logically.",
            "I enjoy receiving constructive criticism.",
            "I like defending user-centered solutions with evidence.",
            "I feel motivated when collaborating in teams.",
            "I enjoy discussing improvements openly.",
            "I like translating technical requirements into user-friendly solutions.",
            "I feel confident giving feedback to others.",
            "I enjoy aligning team goals with user needs."
        ]
    },
    {
        title: "Section 7: Attention to Detail & Patience",
        questions: [
            "I notice small inconsistencies in layouts.",
            "I enjoy refining small design elements.",
            "I feel patient while adjusting minor spacing issues.",
            "I like reviewing designs multiple times before finalizing.",
            "I feel satisfied when alignment is perfect.",
            "I enjoy checking usability step by step.",
            "I like ensuring consistency across screens.",
            "I feel motivated to polish designs thoroughly.",
            "I enjoy iterative improvement.",
            "I stay focused while making detailed adjustments."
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