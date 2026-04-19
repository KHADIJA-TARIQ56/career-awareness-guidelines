const sections = [
    {
        title: "Section 1: Structure & Order Mindset",
        questions: [
            "I enjoy organizing information into clear structures.",
            "I prefer systematic storage over scattered data.",
            "I feel satisfied when everything has a proper place.",
            "I like creating logical relationships between records.",
            "I feel comfortable designing structured systems.",
            "I enjoy categorizing information precisely.",
            "I like ensuring consistency across large datasets.",
            "I feel motivated maintaining organized environments.",
            "I enjoy building clean data hierarchies.",
            "I prefer structured frameworks over chaos."
        ]
    },
    {
        title: "Section 2: Security & Data Protection",
        questions: [
            "I feel responsible protecting sensitive information.",
            "I enjoy learning about data access control.",
            "I like limiting system vulnerabilities.",
            "I feel motivated ensuring privacy standards.",
            "I enjoy setting permissions carefully.",
            "I like monitoring unauthorized access attempts.",
            "I feel confident implementing backup strategies.",
            "I enjoy preventing data breaches proactively.",
            "I like securing information layers systematically.",
            "I feel comfortable handling confidential systems."
        ]
    },
    {
        title: "Section 3: System Reliability & Stability",
        questions: [
            "I enjoy ensuring systems run without interruption.",
            "I feel calm maintaining backend stability.",
            "I like monitoring performance regularly.",
            "I feel motivated reducing system downtime.",
            "I enjoy fine-tuning performance settings.",
            "I like identifying potential bottlenecks early.",
            "I feel satisfied when systems operate smoothly.",
            "I enjoy planning preventive maintenance.",
            "I like maintaining consistent uptime.",
            "I feel responsible for long-term system health."
        ]
    },
    {
        title: "Section 4: Data Integrity & Accuracy",
        questions: [
            "I enjoy verifying data correctness.",
            "I like ensuring no duplicate or corrupted entries exist.",
            "I feel motivated maintaining data accuracy.",
            "I enjoy checking consistency rules.",
            "I like validating input constraints carefully.",
            "I feel comfortable auditing stored information.",
            "I enjoy implementing validation mechanisms.",
            "I like maintaining clean and reliable databases.",
            "I feel responsible for eliminating data inconsistencies.",
            "I enjoy enforcing data standards."
        ]
    },
    {
        title: "Section 5: Backup, Recovery & Crisis Handling",
        questions: [
            "I stay calm during system failures.",
            "I enjoy planning disaster recovery strategies.",
            "I feel confident restoring systems from backups.",
            "I like preparing for worst-case scenarios.",
            "I feel motivated preventing data loss.",
            "I enjoy creating automated backup systems.",
            "I like testing recovery procedures.",
            "I feel comfortable responding to emergencies.",
            "I enjoy minimizing operational risks.",
            "I prefer proactive preparation over reactive fixing."
        ]
    },
    {
        title: "Section 6: Query Logic & Optimization",
        questions: [
            "I enjoy writing structured data queries.",
            "I like optimizing query performance.",
            "I feel satisfied when execution time improves.",
            "I enjoy analyzing execution plans.",
            "I like improving indexing strategies.",
            "I feel motivated reducing resource usage.",
            "I enjoy designing efficient data retrieval systems.",
            "I like balancing performance with storage costs.",
            "I feel curious about database engines.",
            "I enjoy refining logical query structures."
        ]
    },
    {
        title: "Section 7: Discipline, Precision & Long-Term Thinking",
        questions: [
            "I enjoy working with precision.",
            "I like following structured procedures.",
            "I feel comfortable maintaining detailed documentation.",
            "I enjoy long-term system planning.",
            "I prefer stability over rapid experimentation.",
            "I feel motivated by reliability standards.",
            "I enjoy maintaining digital infrastructure quietly.",
            "I like being the backbone of technical systems.",
            "I feel responsible for organizational data health.",
            "I value consistency over improvisation."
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
document.getElementById("questionNumber").innerText =
"Question " + (currentQuestion + 1) + " of 10";

document.getElementById("questionText").innerText =
section.questions[currentQuestion];

const optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";

["Hate it", "Dislike it", "Neutral", "Like it"].forEach((opt, index) => {

let option = document.createElement("label");
option.innerHTML =
`<input type="radio" name="option" value="${index}" onchange="nextQuestion()"> ${opt}`;
optionsDiv.appendChild(option);

});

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

let analysis;

if (percentage >= 80) {
    analysis = "Strong psychological suitability for Database Administrator 🚀";
}
else if (percentage >= 60) {
    analysis = "Good potential with skill development.";
}
else if (percentage >= 40) {
    analysis = "Moderate fit for this field.";
}
else {
    analysis = "Database Administration may not strongly match your personality.";
}

document.getElementById("container").innerHTML =
`<h2>Final Assessment</h2>
<p><strong>Score:</strong> ${percentage}%</p>
<p><strong>Result:</strong> ${analysis}</p>`;

}

loadQuestion();
