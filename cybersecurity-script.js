const sections = [
    {
        title: "Section 1: Threat Awareness Mindset",
        questions: [
            "I naturally think about how systems could be attacked.",
            "I enjoy spotting hidden vulnerabilities.",
            "I feel alert when analyzing digital risks.",
            "I like questioning system weaknesses.",
            "I feel curious about how breaches happen.",
            "I enjoy identifying suspicious patterns.",
            "I think proactively about digital safety.",
            "I prefer secure systems over convenient ones.",
            "I like learning how hackers think.",
            "I feel responsible for preventing digital harm."
        ]
    },
    {
        title: "Section 2: Defensive Strategy Thinking",
        questions: [
            "I enjoy building protective layers in systems.",
            "I like planning security architectures.",
            "I feel motivated creating defense strategies.",
            "I enjoy testing system resilience.",
            "I prefer prevention over repair.",
            "I like simulating attack scenarios.",
            "I feel confident setting access policies.",
            "I enjoy risk assessment exercises.",
            "I prefer strict control over open access.",
            "I feel satisfied strengthening security walls."
        ]
    },
    {
        title: "Section 3: Investigation & Forensics",
        questions: [
            "I enjoy tracing digital footprints.",
            "I like investigating unusual activity.",
            "I feel calm analyzing incidents.",
            "I enjoy uncovering hidden causes.",
            "I like examining logs for patterns.",
            "I feel curious about digital evidence.",
            "I enjoy solving security mysteries.",
            "I prefer fact-based conclusions.",
            "I like documenting investigation results.",
            "I feel patient when analyzing complex cases."
        ]
    },
    {
        title: "Section 4: Ethical Hacking Interest",
        questions: [
            "I enjoy testing system defenses legally.",
            "I feel excited discovering vulnerabilities responsibly.",
            "I like penetration testing challenges.",
            "I enjoy thinking like an attacker to defend better.",
            "I feel motivated strengthening weak systems.",
            "I enjoy controlled ethical hacking simulations.",
            "I like improving security after testing flaws.",
            "I prefer proactive defense over passive monitoring.",
            "I feel satisfied closing security gaps.",
            "I enjoy working in high-alert environments."
        ]
    },
    {
        title: "Section 5: Network Protection",
        questions: [
            "I enjoy understanding how data travels across networks.",
            "I like securing communication channels.",
            "I feel interested in firewall systems.",
            "I enjoy monitoring traffic flow.",
            "I like detecting abnormal network behavior.",
            "I feel responsible for secure connectivity.",
            "I enjoy designing secure network structures.",
            "I like controlling digital access points.",
            "I prefer encrypted communication.",
            "I enjoy strengthening infrastructure defense."
        ]
    },
    {
        title: "Section 6: Policies & Compliance",
        questions: [
            "I enjoy following security standards.",
            "I like creating security guidelines.",
            "I feel comfortable enforcing policies.",
            "I enjoy risk documentation.",
            "I like maintaining regulatory compliance.",
            "I feel confident conducting audits.",
            "I enjoy structured security procedures.",
            "I prefer clear digital rules.",
            "I feel motivated protecting organizational data.",
            "I value discipline in security systems."
        ]
    },
    {
        title: "Section 7: Crisis Response",
        questions: [
            "I stay calm during digital emergencies.",
            "I enjoy rapid incident response.",
            "I feel focused under pressure.",
            "I like making quick defensive decisions.",
            "I feel responsible during breaches.",
            "I enjoy leading crisis mitigation efforts.",
            "I prefer solving urgent technical threats.",
            "I feel alert during critical alerts.",
            "I enjoy minimizing damage fast.",
            "I feel motivated restoring digital stability."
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
        ? "Strong potential and interest in cyber security 🚀"
        : "Cyber security may not be a strong interest.";

    document.getElementById("container").innerHTML = `
        <h2>Final Assessment 🎯</h2>
        <p><strong>Score:</strong> ${percentage}%</p>
        <p><strong>Analysis:</strong> ${analysis}</p>
    `;
}

// Start quiz
loadQuestion();