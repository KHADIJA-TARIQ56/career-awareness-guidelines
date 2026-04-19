const sections = [
{
    title: "Section 1: Cloud Infrastructure & Systems Thinking",
    questions: [
        {q:"Do you like understanding how computer systems work?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do servers and networking concepts interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy managing digital systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like learning about system architecture?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think infrastructure is important for technology?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy solving system-related problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do large-scale systems interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to learn how cloud services operate?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like structured technical environments?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy optimizing system performance?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 2: Technical Curiosity & Learning",
    questions: [
        {q:"Are you curious about how technology works?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy learning technical concepts?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like exploring new digital tools?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technical challenges interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to improve technical knowledge?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy experimenting with technology?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like learning computer topics?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you believe technology shapes the future?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy understanding technical problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like exploring system functionalities?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 3: Security & Data Awareness",
    questions: [
        {q:"Do you think data security is important?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you care about protecting digital information?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do privacy issues interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you believe secure systems are essential?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do cybersecurity challenges interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to learn about secure technologies?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you consider safety in digital systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think user data should be protected?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do security problems interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you value responsible technology use?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 4: Problem Solving in Technology",
    questions: [
        {q:"Do you enjoy solving technical problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like finding solutions to challenges?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do logical thinking help problem solving?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technical puzzles interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you like improving existing systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy troubleshooting issues?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do problem-solving tasks interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think solutions require logic?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy fixing technical issues?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do challenges motivate you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 5: Career Interest in Cloud Engineering",
    questions: [
        {q:"Cloud engineering interests you as a career?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to work in technology fields?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technical careers excite you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think cloud computing is important?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to work with digital systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technology careers interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you see yourself in technical professions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to build technology solutions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do cloud careers seem future-oriented?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technical professions appeal to you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 6: Logical & Structured Thinking",
    questions: [
        {q:"Do you like structured problem solving?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do logical tasks interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you prefer reasoning over guessing?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do structured approaches help problem solving?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do step-by-step solutions work best?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy analyzing situations?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do logical challenges interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think systematically?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do structured systems appeal to you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you enjoy logical decision making?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
},
{
    title: "Section 7: Future & Technology Mindset",
    questions: [
        {q:"Do you believe technology shapes the future?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you think cloud computing is important?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to work with modern technologies?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you believe technology improves lives?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do digital solutions have value?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to learn modern skills?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do technology create opportunities?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you believe innovation drives progress?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you want to be part of technological growth?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
        {q:"Do you see technology as a career path?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
    ]
}
];


let currentSection = 0;
let currentQuestion = 0;
let totalScore = 0;

function loadQuestion(){
    const section = sections[currentSection];
    const q = section.questions[currentQuestion];

    document.getElementById("sectionTitle").innerText = section.title;
    document.getElementById("questionNumber").innerText = `Question ${currentQuestion + 1} of ${section.questions.length}`;
    document.getElementById("questionText").innerText = q.q;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach((opt, index) => {
        optionsDiv.innerHTML += `
        <label>
            <input type="radio" name="option" value="${index}">
            ${opt}
        </label>`;
    });

    document.getElementById("result").innerHTML = "";
}

function nextQuestion(){
    const selected = document.querySelector('input[name="option"]:checked');
    if(!selected) return;

    totalScore += sections[currentSection]
        .questions[currentQuestion]
        .weight[selected.value];

    currentQuestion++;

    if(currentQuestion < sections[currentSection].questions.length){
        loadQuestion();
    } else {
        showSectionResult();
    }
}

function showSectionResult(){
    let maxScore = sections[currentSection].questions.length * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let analysis = "";

    if(percentage >= 80){
        analysis = "Strong potential in AI Engineering 🚀";
    }
    else if(percentage >= 60){
        analysis = "Good suitability for AI and technical fields.";
    }
    else if(percentage >= 40){
        analysis = "Moderate suitability, improvement needed.";
    }
    else{
        analysis = "AI Engineering may not be the best fit.";
    }

    document.getElementById("result").innerHTML = `
        <h3>${sections[currentSection].title} Result</h3>
        <p><strong>Score:</strong> ${percentage}%</p>
        <p><strong>Analysis:</strong> ${analysis}</p>
    `;

   setTimeout(() => {
    currentSection++;
    currentQuestion = 0;
    totalScore = 0;

    if(currentSection < sections.length){
        loadQuestion();
    } else {
        showFinalResult();
    }
}, 20000);
}

function prevQuestion(){
    if(currentQuestion > 0){
        currentQuestion--;
        loadQuestion();
    }
}

function showFinalResult(){
    let maxScore = sections.length * 10 * 3;
    let percentage = Math.round((totalScore / maxScore) * 100);

    let finalAnalysis = "";

    if(percentage >= 80){
        finalAnalysis = "Highly suitable for AI Engineering 🚀";
    }
    else if(percentage >= 60){
        finalAnalysis = "Good potential in AI and technical fields.";
    }
    else if(percentage >= 40){
        finalAnalysis = "Moderate suitability, consider skill development.";
    }
    else{
        finalAnalysis = "AI Engineering may not be suitable at this time.";
    }

    document.getElementById("result").innerHTML = `
        <h2>Final Assessment 🎯</h2>
        <p><strong>Total Score:</strong> ${percentage}%</p>
        <p><strong>Result:</strong> ${finalAnalysis}</p>
    `;
}

loadQuestion();