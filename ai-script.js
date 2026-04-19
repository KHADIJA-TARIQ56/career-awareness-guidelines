const sections = [

{
title: "Section 1: Analytical Thinking & Problem Solving",
questions: [
{q:"Do you enjoy solving logical problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like breaking problems into smaller parts?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you analyze situations before deciding?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do puzzles and logical challenges interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you prefer reasoning over guessing?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you search for patterns in problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like finding better solutions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you think critically before acting?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you enjoy solving technical challenges?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you believe logical thinking improves decisions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 2: Interest in AI & Technology",
questions: [
{q:"Are you interested in learning AI?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like exploring new technologies?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Does AI innovation excite you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you think AI improves human life?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Are you curious about how AI works?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like working with digital systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Technology challenges interest you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you believe AI is the future?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you enjoy learning AI concepts?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI problem solving interests you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 3: Learning & Adaptability",
questions: [
{q:"Do you like learning new skills?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Are you open to new ideas?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you adapt to changing situations?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you enjoy continuous learning?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you accept constructive feedback?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do challenges motivate you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you try to improve your skills?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Learning technical concepts interests you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you believe learning never stops?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you enjoy self-improvement?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 4: Ethical & Responsible Thinking",
questions: [
{q:"AI should be used responsibly.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you value user privacy?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Ethics matter in technology.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI should benefit society.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you think AI needs rules?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Technology should avoid harm.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Responsible AI builds trust.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Ethical decisions matter in AI.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI should respect human values.", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you believe AI must be safe?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 5: Creativity & Innovation",
questions: [
{q:"Do you enjoy creative problem solving?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Innovation excites you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like finding new solutions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Creative thinking helps AI development?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you think outside the box?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Technology innovation interests you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you enjoy experimenting with ideas?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI requires creative problem solving?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you like building new solutions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Innovation improves technology?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 6: Emotional Stability & Focus",
questions: [
{q:"Can you stay calm under pressure?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you focus on long tasks?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Emotional stability helps decisions?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do challenges affect you less?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you handle criticism well?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Staying focused is easy for you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you solve problems calmly?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Technical stress doesn’t affect you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you remain patient in difficulties?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Mental strength helps AI learning?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
]
},

{
title: "Section 7: Career Suitability for AI Engineering",
questions: [
{q:"AI engineering interests you as a career?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Do you want to work with AI systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI can solve real-world problems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Technology careers excite you?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI is a good career choice?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"You want to build intelligent systems?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI engineering requires logical skills?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"Would you enjoy AI development?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI field matches your interests?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]},
{q:"AI engineering is future-oriented?", options:["Hate it","Dislike it","Neutral","Like it"], weight:[0,1,2,3]}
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