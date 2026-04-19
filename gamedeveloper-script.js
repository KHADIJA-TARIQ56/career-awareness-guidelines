const sections = [
    {
        title: "Section 1: Imagination & World-Building",
        questions: [
            "I enjoy imagining entirely new worlds and environments.",
            "I like creating fictional characters with unique abilities.",
            "I feel excited designing alternate realities.",
            "I enjoy building stories that players can explore.",
            "I like thinking about how game worlds evolve over time.",
            "I feel motivated creating immersive digital experiences.",
            "I enjoy designing environments that feel alive.",
            "I like combining creativity with structured rules.",
            "I imagine interactive universes in my mind.",
            "I enjoy turning imagination into playable experiences."
        ]
    },
    {
        title: "Section 2: Gameplay Mechanics & Systems",
        questions: [
            "I enjoy designing rules that define how something works.",
            "I like balancing challenge and fairness.",
            "I feel curious about how mechanics influence player behavior.",
            "I enjoy testing different gameplay systems.",
            "I like analyzing why certain games feel addictive.",
            "I feel motivated creating smooth control systems.",
            "I enjoy adjusting mechanics until they feel “right.”",
            "I like designing progression systems.",
            "I feel comfortable structuring reward systems.",
            "I enjoy refining game loops."
        ]
    },
    {
        title: "Section 3: Technical Creativity",
        questions: [
            "I enjoy coding interactive systems.",
            "I like programming character movement and physics.",
            "I feel excited when animations sync perfectly.",
            "I enjoy working with game engines.",
            "I like solving performance issues in real-time environments.",
            "I feel motivated optimizing graphics rendering.",
            "I enjoy debugging unexpected in-game behavior.",
            "I like implementing AI for non-player characters.",
            "I feel curious about game physics calculations.",
            "I enjoy merging art with technical execution."
        ]
    },
    {
        title: "Section 4: Visual & Audio Experience",
        questions: [
            "I enjoy thinking about lighting and atmosphere.",
            "I like designing mood through color and sound.",
            "I feel excited when visuals create emotion.",
            "I enjoy enhancing immersion using audio cues.",
            "I like adjusting camera perspectives creatively.",
            "I feel motivated designing cinematic sequences.",
            "I enjoy experimenting with visual effects.",
            "I like creating smooth transitions between scenes.",
            "I feel comfortable shaping player experience visually.",
            "I enjoy crafting memorable digital moments."
        ]
    },
    {
        title: "Section 5: Player Psychology & Engagement",
        questions: [
            "I enjoy understanding what keeps players engaged.",
            "I like designing experiences that trigger curiosity.",
            "I feel motivated creating meaningful challenges.",
            "I enjoy analyzing player decision-making.",
            "I like testing emotional reactions to gameplay.",
            "I feel curious about reward motivation systems.",
            "I enjoy designing surprise elements.",
            "I like balancing tension and relief in experiences.",
            "I feel satisfied when players feel accomplished.",
            "I enjoy designing interactive storytelling."
        ]
    },
    {
        title: "Section 6: Iteration & Improvement",
        questions: [
            "I enjoy refining projects repeatedly.",
            "I like testing prototypes multiple times.",
            "I feel patient improving small gameplay details.",
            "I enjoy gathering feedback to enhance experience.",
            "I like optimizing performance step by step.",
            "I feel motivated polishing mechanics until smooth.",
            "I enjoy redesigning systems if they feel weak.",
            "I like improving user interface elements.",
            "I feel comfortable making major adjustments mid-project.",
            "I enjoy continuous improvement cycles."
        ]
    },
    {
        title: "Section 7: Passion, Vision & Industry Drive",
        questions: [
            "I feel inspired by modern gaming innovation.",
            "I enjoy following trends in interactive entertainment.",
            "I like learning about game development tools.",
            "I feel motivated contributing to digital entertainment.",
            "I enjoy collaborating with artists and programmers.",
            "I like building experiences that entertain millions.",
            "I feel excited seeing my ideas become playable.",
            "I enjoy being part of creative technology.",
            "I feel comfortable working on long development cycles.",
            "I enjoy transforming ideas into immersive realities."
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