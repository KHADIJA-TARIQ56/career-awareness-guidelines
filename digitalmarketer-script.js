const sections = [
    {
        title: "Section 1: Trend Awareness & Cultural Sensitivity",
        questions: [
            "I enjoy keeping up with social media trends.",
            "I notice viral content patterns quickly.",
            "I feel curious about why certain posts go viral.",
            "I enjoy analyzing trending hashtags.",
            "I like observing shifts in online culture.",
            "I feel motivated understanding audience behavior.",
            "I enjoy spotting emerging digital trends.",
            "I like adapting ideas to match current hype.",
            "I feel excited when identifying market opportunities.",
            "I enjoy staying ahead of digital movements."
        ]
    },
    {
        title: "Section 2: Audience Psychology & Influence",
        questions: [
            "I enjoy understanding what motivates people to click.",
            "I like analyzing emotional triggers in advertisements.",
            "I feel curious about consumer decision-making.",
            "I enjoy crafting persuasive messages.",
            "I like influencing buying behavior ethically.",
            "I feel motivated designing compelling calls-to-action.",
            "I enjoy testing different messaging tones.",
            "I like predicting audience reactions.",
            "I feel satisfied when engagement increases.",
            "I enjoy building trust through communication."
        ]
    },
    {
        title: "Section 3: Analytics & Performance Tracking",
        questions: [
            "I enjoy analyzing campaign performance metrics.",
            "I like interpreting conversion rates.",
            "I feel comfortable reading data dashboards.",
            "I enjoy optimizing campaigns based on numbers.",
            "I like comparing engagement statistics.",
            "I feel motivated improving ROI.",
            "I enjoy testing different ad variations.",
            "I like identifying performance bottlenecks.",
            "I feel curious about audience segmentation data.",
            "I enjoy making data-driven marketing decisions."
        ]
    },
    {
        title: "Section 4: Creative Content & Branding",
        questions: [
            "I enjoy creating catchy captions.",
            "I like designing brand storytelling concepts.",
            "I feel excited brainstorming campaign ideas.",
            "I enjoy developing unique brand voices.",
            "I like creating visually appealing promotional content.",
            "I feel motivated designing memorable campaigns.",
            "I enjoy crafting short-form digital content.",
            "I like building consistent brand identity.",
            "I feel satisfied when content connects emotionally.",
            "I enjoy blending creativity with strategy."
        ]
    },
    {
        title: "Section 5: Strategy & Growth Thinking",
        questions: [
            "I enjoy planning long-term marketing strategies.",
            "I like setting measurable campaign goals.",
            "I feel curious about growth hacking techniques.",
            "I enjoy scaling digital campaigns.",
            "I like analyzing competitor strategies.",
            "I feel motivated identifying new growth channels.",
            "I enjoy planning product launches.",
            "I like adjusting strategy based on feedback.",
            "I feel confident evaluating campaign effectiveness.",
            "I enjoy thinking about market positioning."
        ]
    },
    {
        title: "Section 6: Communication & Collaboration",
        questions: [
            "I enjoy presenting marketing ideas to others.",
            "I like collaborating with creative teams.",
            "I feel comfortable pitching campaign strategies.",
            "I enjoy negotiating with clients or stakeholders.",
            "I like gathering audience feedback.",
            "I feel motivated working on brand partnerships.",
            "I enjoy explaining marketing concepts clearly.",
            "I like managing multiple communication channels.",
            "I feel confident discussing performance reports.",
            "I enjoy engaging directly with online communities."
        ]
    },
    {
        title: "Section 7: Adaptability & Fast-Paced Environment",
        questions: [
            "I enjoy working in fast-changing environments.",
            "I like responding quickly to trends.",
            "I feel motivated adjusting campaigns instantly.",
            "I enjoy experimenting with new platforms.",
            "I like multitasking across digital channels.",
            "I feel comfortable handling online criticism.",
            "I enjoy improving campaigns in real time.",
            "I like adapting content formats rapidly.",
            "I feel energized by dynamic work settings.",
            "I enjoy continuous digital evolution."
        ]
    }
];


let currentSection = 0;
let currentQuestion = 0;
let totalScore = 0;
let overallScore = 0; // To track total across all sections

// Load the current question
function loadQuestion() {
    if (currentSection >= sections.length) {
        showFinalResult();
        return;
    }

    const section = sections[currentSection];

    if (currentQuestion >= section.questions.length) {
        showSectionResult();
        return;
    }

    document.getElementById("sectionTitle").innerText = section.title;
    document.getElementById("questionNumber").innerText = 
        `Question ${currentQuestion + 1} of ${section.questions.length}`;
    document.getElementById("questionText").innerText = section.questions[currentQuestion];

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    ["Hate it", "Dislike it", "Neutral", "Like it"].forEach((opt, index) => {
        let option = document.createElement("label");
        option.innerHTML = `<input type="radio" name="option" value="${index}" onchange="nextQuestion()"> ${opt}`;
        optionsDiv.appendChild(option);
    });

    // Clear previous result (if any)
    document.getElementById("result").innerHTML = "";
}

// Called when user selects an option
function nextQuestion() {
    const selected = document.querySelector('input[name="option"]:checked');
    if (!selected) return;

    let value = parseInt(selected.value);
    totalScore += value;
    overallScore += value;

    currentQuestion++;
    loadQuestion();
}

// Show section result with OK button
function showSectionResult() {
    let maxScore = sections[currentSection].questions.length * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let analysis;
    if (percentage >= 80) {
        analysis = "Strong interest and potential 🚀";
    } else if (percentage >= 60) {
        analysis = "Good potential with skill development.";
    } else if (percentage >= 40) {
        analysis = "Moderate fit for this field.";
    } else {
        analysis = "This area may not strongly match your interests.";
    }

    document.getElementById("result").innerHTML = `
        <h3>${sections[currentSection].title} Result</h3>
        <p><strong>Score:</strong> ${percentage}%</p>
        <p><strong>Analysis:</strong> ${analysis}</p>
        <button onclick="nextSection()">OK</button>
    `;
}

// Move to next section
function nextSection() {
    totalScore = 0;
    currentQuestion = 0;
    currentSection++;

    document.getElementById("result").innerHTML = "";

    if (currentSection < sections.length) {
        loadQuestion();
    } else {
        showFinalResult();
    }
}

// Show final quiz result
function showFinalResult() {
    let maxScore = sections.length * 10 * 3;
    let percentage = Math.round((overallScore / maxScore) * 100);

    let careerSuggestion;
    if (percentage >= 80) {
        careerSuggestion = "🔥 You are highly suited for Digital Marketing Strategist / Growth Hacker";
    } else if (percentage >= 60) {
        careerSuggestion = "🚀 You can become a Content Creator / Social Media Manager";
    } else if (percentage >= 40) {
        careerSuggestion = "👍 You have some interest – explore Digital Marketing basics";
    } else {
        careerSuggestion = "❗ Digital Marketing may not be your strongest field";
    }

    document.getElementById("container").innerHTML = `
        <h2>Final Assessment 🎯</h2>
        <p><strong>Total Score:</strong> ${percentage}%</p>
        <p><strong>Career Suggestion:</strong> ${careerSuggestion}</p>
    `;
}

// Start the quiz
loadQuestion();

