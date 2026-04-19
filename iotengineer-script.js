const sections = [
    {
        title: "Section 1: Connected World Mindset",
        questions: [
            "I imagine everyday objects being connected to the internet.",
            "I feel excited about smart homes and smart cities.",
            "I enjoy thinking about devices communicating with each other.",
            "I like the idea of real-time data from physical objects.",
            "I feel curious about how sensors collect environmental data.",
            "I enjoy automation in daily life.",
            "I imagine improving cities using connected systems.",
            "I feel motivated by futuristic technology concepts.",
            "I like exploring how physical and digital worlds merge.",
            "I enjoy thinking about intelligent ecosystems."
        ]
    },
    {
        title: "Section 2: Hardware Curiosity & Embedded Systems",
        questions: [
            "I enjoy working with small electronic components.",
            "I feel comfortable handling circuit boards.",
            "I like understanding how microcontrollers function.",
            "I enjoy connecting sensors to devices.",
            "I feel curious about voltage, current, and signals.",
            "I like assembling hardware modules.",
            "I enjoy testing physical prototypes.",
            "I feel motivated troubleshooting hardware issues.",
            "I like experimenting with embedded systems.",
            "I enjoy building small electronic projects."
        ]
    },
    {
        title: "Section 3: Networking & Communication Systems",
        questions: [
            "I enjoy learning how devices communicate wirelessly.",
            "I feel curious about WiFi, Bluetooth, and LoRa technologies.",
            "I like understanding network protocols.",
            "I enjoy configuring device communication settings.",
            "I feel motivated by real-time data transmission.",
            "I like analyzing signal strength and connectivity issues.",
            "I enjoy ensuring stable device connections.",
            "I feel confident exploring cloud-device integration.",
            "I like working with network-based architectures.",
            "I enjoy optimizing communication efficiency."
        ]
    },
    {
        title: "Section 4: Automation & Smart Logic",
        questions: [
            "I enjoy designing systems that respond automatically to conditions.",
            "I like creating rule-based automation workflows.",
            "I feel excited when devices act without manual control.",
            "I enjoy building smart monitoring systems.",
            "I like programming event-driven responses.",
            "I feel motivated creating energy-efficient solutions.",
            "I enjoy predictive automation concepts.",
            "I like improving system responsiveness.",
            "I feel satisfied when automation reduces human effort.",
            "I enjoy designing intelligent trigger systems."
        ]
    },
    {
        title: "Section 5: Security & Responsibility",
        questions: [
            "I feel concerned about data privacy in connected devices.",
            "I enjoy learning about device security protocols.",
            "I like protecting systems from cyber threats.",
            "I feel responsible for securing connected environments.",
            "I enjoy identifying vulnerabilities in smart systems.",
            "I like implementing secure authentication methods.",
            "I feel motivated ensuring safe communication channels.",
            "I enjoy understanding encryption basics.",
            "I like minimizing risks in connected networks.",
            "I feel comfortable handling sensitive technical responsibility."
        ]
    },
    {
        title: "Section 6: Analytical Thinking & Real-Time Data",
        questions: [
            "I enjoy analyzing data coming from sensors.",
            "I like monitoring dashboards showing live information.",
            "I feel curious about anomaly detection.",
            "I enjoy interpreting environmental data.",
            "I like optimizing performance using real-time feedback.",
            "I feel motivated designing responsive systems.",
            "I enjoy improving efficiency using live metrics.",
            "I like building data-driven device behaviors.",
            "I feel confident working with continuous data streams.",
            "I enjoy adjusting systems based on measured input."
        ]
    },
    {
        title: "Section 7: Innovation & Future Vision",
        questions: [
            "I enjoy imagining next-generation smart environments.",
            "I feel inspired by Industry 4.0 concepts.",
            "I like exploring wearable technology innovations.",
            "I enjoy creating technology that interacts with the physical world.",
            "I feel motivated solving real-world problems using smart devices.",
            "I like building solutions that scale globally.",
            "I enjoy blending AI with connected hardware.",
            "I feel excited about robotics integration.",
            "I like experimenting with futuristic prototypes.",
            "I enjoy being part of technological transformation."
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