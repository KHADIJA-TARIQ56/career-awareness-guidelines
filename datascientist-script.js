
const sections = [
    {
        title: "Section 1: Curiosity About Patterns in Reality",
        questions: [
            "I often notice hidden patterns in everyday situations.",
            "I feel curious about trends behind social behavior.",
            "I enjoy discovering relationships between unrelated factors.",
            "I like questioning why outcomes differ across groups.",
            "I feel motivated to uncover unseen correlations.",
            "I enjoy observing how small changes affect larger systems.",
            "I like analyzing long-term patterns in global events.",
            "I feel curious about how predictions are made.",
            "I enjoy identifying signals within noise.",
            "I like uncovering insights that others miss."
        ]
    },
    {
        title: "Section 2: Love for Data-Driven Decision Making",
        questions: [
            "I prefer decisions backed by measurable evidence.",
            "I feel uncomfortable relying only on assumptions.",
            "I enjoy comparing data before forming opinions.",
            "I like validating claims using statistics.",
            "I feel motivated when numbers clarify uncertainty.",
            "I enjoy evaluating different outcomes using evidence.",
            "I like interpreting metrics to guide strategy.",
            "I feel confident adjusting plans based on results.",
            "I enjoy measuring performance objectively.",
            "I prefer logic over intuition in complex situations."
        ]
    },
    {
        title: "Section 3: AI & Predictive Thinking",
        questions: [
            "I feel fascinated by machine learning systems.",
            "I enjoy predicting outcomes using past information.",
            "I like understanding how recommendation systems work.",
            "I feel curious about neural networks.",
            "I enjoy thinking about automation through intelligence.",
            "I like experimenting with predictive models.",
            "I feel motivated by solving uncertainty with data.",
            "I enjoy analyzing risk probabilities.",
            "I like exploring AI ethics.",
            "I feel excited about intelligent forecasting systems."
        ]
    },
    {
        title: "Section 4: Analytical Depth & Exploration",
        questions: [
            "I enjoy diving deep into complex datasets.",
            "I like cleaning messy information carefully.",
            "I feel satisfied refining raw data.",
            "I enjoy detecting anomalies in datasets.",
            "I like validating results through multiple methods.",
            "I feel motivated exploring edge cases.",
            "I enjoy structuring unorganized information.",
            "I like verifying patterns before accepting them.",
            "I feel comfortable spending hours analyzing details.",
            "I enjoy testing different analytical approaches."
        ]
    },
    {
        title: "Section 5: Real-World Impact & Strategic Insight",
        questions: [
            "I enjoy using data to solve societal problems.",
            "I feel motivated improving systems using insights.",
            "I like identifying opportunities hidden in numbers.",
            "I enjoy guiding decisions that affect many people.",
            "I feel responsible when interpreting sensitive data.",
            "I like helping organizations optimize performance.",
            "I enjoy influencing strategies through analysis.",
            "I feel confident presenting evidence-based insights.",
            "I like measuring real-world impact quantitatively.",
            "I enjoy solving meaningful problems through analytics."
        ]
    },
    {
        title: "Section 6: Visualization & Storytelling Through Data",
        questions: [
            "I enjoy turning data into visual narratives.",
            "I like creating dashboards that explain trends.",
            "I feel satisfied when insights become clear visually.",
            "I enjoy simplifying complex analysis for others.",
            "I like presenting conclusions logically.",
            "I feel motivated designing meaningful charts.",
            "I enjoy transforming statistics into stories.",
            "I like making insights accessible to non-technical audiences.",
            "I feel confident explaining patterns clearly.",
            "I enjoy communicating results effectively."
        ]
    },
    {
        title: "Section 7: Patience, Logic & Intellectual Discipline",
        questions: [
            "I stay patient when results are unclear.",
            "I enjoy methodical experimentation.",
            "I feel comfortable working with uncertainty.",
            "I like repeating tests to confirm results.",
            "I feel motivated solving long-term analytical challenges.",
            "I enjoy improving models gradually.",
            "I like focusing on precision over speed.",
            "I feel calm while debugging data inconsistencies.",
            "I enjoy structured reasoning processes.",
            "I value intellectual accuracy deeply."
        ]
    }
];


let currentSection = 0;
let currentQuestion = 0;
let totalScore = 0;
let sectionScores = [];
let currentSectionScore = 0;

// Load question
function loadQuestion() {

if (currentSection >= sections.length) {
    showFinalResult();
    return;
}

const section = sections[currentSection];

document.getElementById("sectionTitle").innerText = section.title;
document.getElementById("questionNumber").innerText =
"Question " + (currentQuestion + 1) + " of 10";

document.getElementById("questionText").innerText =
section.questions[currentQuestion];

// options
const optionsDiv = document.getElementById("options");
optionsDiv.innerHTML = "";

["Hate it", "Dislike it", "Neutral", "Like it"].forEach((opt, index) => {

let option = document.createElement("label");
option.className = "option";
option.innerHTML =
`<input type="radio" name="option" value="${index}"> ${opt}`;
optionsDiv.appendChild(option);

});

}

// Next question
function nextQuestion() {

const selected = document.querySelector('input[name="option"]:checked');

if (!selected) {
    alert("Please select an option!");
    return;
}

let score = parseInt(selected.value);
totalScore++;
currentSectionScore += score;

currentQuestion++;

if (currentQuestion >= sections[currentSection].questions.length) {
    sectionScores.push({
        section: sections[currentSection].title,
        score: currentSectionScore
    });

    currentSection++;
    currentQuestion = 0;
    currentSectionScore = 0;
}

loadQuestion();

}

// Final result with section-wise score
function showFinalResult() {

let maxScore = sections.length * 10 * 3;
let percentage = Math.round((totalScore / maxScore) * 100);

let analysis;

if (percentage >= 80) {
    analysis = "Strong psychological suitability for Data Scientist 🚀";
} 
else if (percentage >= 60) {
    analysis = "Good potential with skill development.";
} 
else if (percentage >= 40) {
    analysis = "Moderate fit for Data Science.";
} 
else {
    analysis = "Data Science may not strongly match your personality.";
}

let resultHTML = `
<h2>Final Assessment</h2>
<p><strong>Total Score Percentage:</strong> ${percentage}%</p>
<p><strong>Result:</strong> ${analysis}</p>

<h3>Section Wise Scores</h3>
<ul>
`;

sectionScores.forEach(sec => {
    let secPercent = Math.round((sec.score / (10 * 3)) * 100);
    resultHTML += `<li>${sec.section}: ${secPercent}%</li>`;
});

resultHTML += `</ul>`;

document.getElementById("container").innerHTML = resultHTML;

}

// Start quiz
loadQuestion();

