// --- Game Configuration and Localization Data ---
const TOTAL_QUESTIONS = 10;
const TIME_PER_QUESTION = 20; // seconds

let currentLanguage = 'en';
let playerName = '';
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let questions = [];

// Localization Object for English, French, and Arabic
const langData = {
    en: {
        title: "Decimal Dash",
        startTitle: "Ready to Master Decimals?",
        startInstructions: "Enter your name and click 'Start' to begin!",
        playerNameLabel: "Player Name:",
        startButton: "Start Game",
        showResultsButton: "Show Previous Results",
        exitButton: "X",
        exitConfirm: "Do you want to clear all student results data before exiting?",
        yes: "Yes",
        no: "No",
        score: "Score:",
        question: "Q:",
        certTitle: "Certificate of Achievement",
        certName: "Player: ",
        certScore: "Score: ",
        certPercent: "Percentage: ",
        printCert: "Print Certificate",
        playAgain: "Play Again",
        resultsTitle: "Student Results Table",
        thName: "Name",
        thScore: "Score",
        thPercent: "Percent",
        thDate: "Date",
        backToStart: "Back to Start",
        encouragementGreat: "Fantastic work! Your decimal skills are excellent. Keep up the great learning!",
        encouragementGood: "Well done! You have a solid understanding of decimals. A little more practice and you'll be a master!",
        encouragementNeed: "Good attempt! Decimals can be tricky. Reviewing the concepts will help you improve next time. Never give up!",
        placeValue: (num, place) => `What is the value of the digit in the **${place} place** in the number **${num}**?`,
        compare: (num1, num2) => `Which number is **greater**?`,
        round: (num, place) => `Round **${num}** to the nearest **${place} place**?`,
        ths: {
            ones: "ones", tenths: "tenths", hundredths: "hundredths", thousandths: "thousandths"
        }
    },
    fr: {
        title: "Course des Décimales",
        startTitle: "Prêt à Maîtriser les Décimales ?",
        startInstructions: "Entrez votre nom et cliquez sur 'Démarrer' pour commencer !",
        playerNameLabel: "Nom du Joueur:",
        startButton: "Démarrer le Jeu",
        showResultsButton: "Afficher les Résultats Précédents",
        exitButton: "X",
        exitConfirm: "Voulez-vous effacer toutes les données des résultats des élèves avant de quitter ?",
        yes: "Oui",
        no: "Non",
        score: "Score:",
        question: "Q:",
        certTitle: "Certificat de Réussite",
        certName: "Joueur : ",
        certScore: "Score : ",
        certPercent: "Pourcentage : ",
        printCert: "Imprimer le Certificat",
        playAgain: "Rejouer",
        resultsTitle: "Tableau des Résultats des Élèves",
        thName: "Nom",
        thScore: "Score",
        thPercent: "Pourcent",
        thDate: "Date",
        backToStart: "Retour à l'Accueil",
        encouragementGreat: "Travail fantastique ! Vos compétences en décimales sont excellentes. Continuez ainsi !",
        encouragementGood: "Bravo ! Vous avez une bonne compréhension des décimales. Encore un peu de pratique et vous serez un expert !",
        encouragementNeed: "Bonne tentative ! Les décimales peuvent être délicates. Revoir les concepts vous aidera à vous améliorer. N'abandonnez jamais !",
        placeValue: (num, place) => `Quelle est la valeur du chiffre à la position des **${place}** dans le nombre **${num}**?`,
        compare: (num1, num2) => `Quel nombre est le **plus grand**?`,
        round: (num, place) => `Arrondissez **${num}** au **${place} le plus proche**?`,
        ths: {
            ones: "unités", tenths: "dixièmes", hundredths: "centièmes", thousandths: "millièmes"
        }
    },
    ar: {
        title: "سباق الأعداد العشرية",
        startTitle: "هل أنت مستعد لإتقان الأعداد العشرية؟",
        startInstructions: "أدخل اسمك واضغط على 'ابدأ' للبدء!",
        playerNameLabel: "اسم اللاعب:",
        startButton: "ابدأ اللعبة",
        showResultsButton: "عرض النتائج السابقة",
        exitButton: "X",
        exitConfirm: "هل تريد مسح جميع بيانات نتائج الطلاب قبل الخروج؟",
        yes: "نعم",
        no: "لا",
        score: "النتيجة:",
        question: "س:",
        certTitle: "شهادة إنجاز",
        certName: "اللاعب: ",
        certScore: "النتيجة: ",
        certPercent: "النسبة المئوية: ",
        printCert: "طباعة الشهادة",
        playAgain: "العب مجددا",
        resultsTitle: "جدول نتائج الطلاب",
        thName: "الاسم",
        thScore: "النتيجة",
        thPercent: "النسبة",
        thDate: "التاريخ",
        backToStart: "العودة إلى البداية",
        encouragementGreat: "عمل رائع! مهاراتك في الأعداد العشرية ممتازة. استمر في هذا التعلم الرائع!",
        encouragementGood: "أحسنت! لديك فهم جيد للأعداد العشرية. قليل من التدريب الإضافي وستصبح خبيراً!",
        encouragementNeed: "محاولة جيدة! الأعداد العشرية قد تكون صعبة. ستساعدك مراجعة المفاهيم على التحسن في المرة القادمة. لا تستسلم أبداً!",
        placeValue: (num, place) => `ما هي قيمة الرقم في خانة **${place}** في العدد **${num}**؟`,
        compare: (num1, num2) => `أي عدد هو **الأكبر**؟`,
        round: (num, place) => `قرب العدد **${num}** إلى أقرب خانة **${place}**؟`,
        ths: {
            ones: "الآحاد", tenths: "الأعشار", hundredths: "أجزاء المئة", thousandths: "أجزاء الألف"
        }
    }
};

// --- DOM Element Selection ---
const elements = {
    // Screens
    languageScreen: document.getElementById('languageScreen'),
    startScreen: document.getElementById('startScreen'),
    gameScreen: document.getElementById('gameScreen'),
    certificateScreen: document.getElementById('certificateScreen'),
    resultsScreen: document.getElementById('resultsScreen'),

    // Language Buttons
    langButtons: document.querySelectorAll('.lang-button'),

    // Start Screen Elements
    startTitle: document.getElementById('startTitle'),
    startInstructions: document.getElementById('startInstructions'),
    playerNameLabel: document.getElementById('playerNameLabel'),
    playerNameInput: document.getElementById('playerNameInput'),
    startButton: document.getElementById('startButton'),
    showResultsButton: document.getElementById('showResultsButton'),

    // Game Screen Elements
    scoreDisplay: document.getElementById('scoreDisplay'),
    questionCounter: document.getElementById('questionCounter'),
    timerBar: document.getElementById('timerBar'),
    questionText: document.getElementById('questionText'),
    optionsContainer: document.getElementById('optionsContainer'),
    feedback: document.getElementById('feedback'),

    // Certificate Screen Elements
    certTitle: document.getElementById('certTitle'),
    certName: document.getElementById('certName'),
    certScore: document.getElementById('certScore'),
    certPercent: document.getElementById('certPercent'),
    certEncouragement: document.getElementById('certEncouragement'),
    printCertificateButton: document.getElementById('printCertificateButton'),
    playAgainButton: document.getElementById('playAgainButton'),

    // Results Screen Elements
    resultsTitle: document.getElementById('resultsTitle'),
    resultsTableBody: document.querySelector('#resultsTable tbody'),
    thName: document.getElementById('thName'),
    thScore: document.getElementById('thScore'),
    thPercent: document.getElementById('thPercent'),
    thDate: document.getElementById('thDate'),
    backToStartButton: document.getElementById('backToStartButton'),

    // Audio (Ensure these IDs match your index.html audio tags)
    bgMusic: document.getElementById('bgMusic'),
    correctSound: document.getElementById('correctSound'),
    wrongSound: document.getElementById('wrongSound'),

    // Exit Button
    exitGame: document.getElementById('exitGame')
};


// Helper functions for robust audio playback
function playSound(audioElement) {
    if (audioElement && typeof audioElement.play === 'function') {
        audioElement.currentTime = 0;
        audioElement.play().catch(e => console.warn("Audio playback prevented by browser.", e));
    }
}
function stopMusic(audioElement) {
    if (audioElement && typeof audioElement.pause === 'function') {
        audioElement.pause();
        audioElement.currentTime = 0;
    }
}

// --- Core Game Functions ---

function applyLocalization() {
    const data = langData[currentLanguage];
    document.title = data.title;
    elements.startTitle.textContent = data.startTitle;
    elements.startInstructions.textContent = data.startInstructions;
    elements.playerNameLabel.textContent = data.playerNameLabel;
    elements.playerNameInput.placeholder = data.playerNameLabel; 
    elements.startButton.textContent = data.startButton;
    elements.showResultsButton.textContent = data.showResultsButton;
    elements.exitGame.textContent = data.exitButton;

    // Certificate
    elements.certTitle.textContent = data.certTitle;
    elements.printCertificateButton.textContent = data.printCert;
    elements.playAgainButton.textContent = data.playAgain;

    // Results Table
    elements.resultsTitle.textContent = data.resultsTitle;
    elements.thName.textContent = data.thName;
    elements.thScore.textContent = data.thScore;
    elements.thPercent.textContent = data.thPercent;
    elements.thDate.textContent = data.thDate;
    elements.backToStartButton.textContent = data.backToStart;

    // Arabic-specific styling (RTL)
    document.body.style.direction = (currentLanguage === 'ar') ? 'rtl' : 'ltr';
    const tableElement = document.getElementById('resultsTable');
    if (tableElement) {
        tableElement.style.textAlign = (currentLanguage === 'ar') ? 'right' : 'left'; 
    }
}

function switchScreen(screen) {
    const screens = [elements.languageScreen, elements.startScreen, elements.gameScreen, elements.certificateScreen, elements.resultsScreen];
    
    // Deactivate all screens
    screens.forEach(s => {
        if (s) s.classList.remove('active');
    });

    // Activate the target screen
    if (screen) {
        screen.classList.add('active');
    }

    // Control music playback
    if (screen === elements.gameScreen) {
        playSound(elements.bgMusic);
    } else {
        stopMusic(elements.bgMusic);
    }
}

function generateDecimal(min, max, places) {
    let num = Math.random() * (max - min) + min;
    return num.toFixed(places);
}

function generateQuestions() {
    questions = [];
    const placeNames = ['ones', 'tenths', 'hundredths', 'thousandths'];
    const numTypes = ['placeValue', 'compare', 'round'];
    const { ths, placeValue, compare, round } = langData[currentLanguage];

    for (let i = 0; i < TOTAL_QUESTIONS; i++) {
        const type = numTypes[Math.floor(Math.random() * numTypes.length)];
        let questionData = {};

        switch (type) {
            case 'placeValue': {
                const decimal = generateDecimal(10, 99, 3);
                const placeIndex = Math.floor(Math.random() * 4); 
                const place = placeNames[placeIndex];
                const placeLocalized = ths[place];
                const digits = decimal.replace('.', '').split('').map(Number);
                const valueMap = { 0: digits[0] * 1, 1: digits[1] / 10, 2: digits[2] / 100, 3: digits[3] / 1000 };
                const correctValue = valueMap[placeIndex].toFixed(placeIndex === 0 ? 0 : placeIndex);

                questionData.text = placeValue(decimal, placeLocalized);
                questionData.correctAnswer = correctValue;
                
                const options = [correctValue];
                while (options.length < 4) {
                    let incorrect;
                    if (placeIndex === 0) {
                        incorrect = (digits[0] + Math.floor(Math.random() * 5) + 1);
                    } else {
                        let factor = Math.pow(10, -placeIndex);
                        let offset = (Math.random() > 0.5 ? 1 : -1) * factor * (Math.floor(Math.random() * 4) + 1);
                        incorrect = (parseFloat(correctValue) + offset).toFixed(placeIndex);
                    }
                    if (!options.includes(incorrect.toString()) && parseFloat(incorrect) >= 0) {
                        options.push(incorrect.toString());
                    }
                }
                questionData.options = [...new Set(options)].slice(0, 4).sort(() => 0.5 - Math.random());
                break;
            }
            case 'compare': {
                let num1, num2;
                do {
                    num1 = generateDecimal(0.1, 10, 3);
                    num2 = generateDecimal(0.1, 10, 3);
                } while (num1 === num2);

                questionData.text = compare(num1, num2);
                questionData.correctAnswer = (parseFloat(num1) > parseFloat(num2) ? num1 : num2);
                
                const options = [num1, num2]; // Start with the two core numbers
                while (options.length < 4) {
                    // Generate two more distinct distractors
                    let distractor = generateDecimal(0.1, 10, 3);
                    if (!options.includes(distractor)) {
                        options.push(distractor);
                    }
                }
                // Ensure options are unique and randomly sorted
                questionData.options = [...new Set(options)].slice(0, 4).sort(() => 0.5 - Math.random());
                break;
            }
            case 'round': {
                const decimal = generateDecimal(1.0, 99.9, 4);
                const placesForRounding = ['tenths', 'hundredths', 'thousandths'];
                const roundTo = placesForRounding[Math.floor(Math.random() * placesForRounding.length)];
                
                // Determine the correct decimal place count for rounding
                const decimalPlaces = roundTo === 'tenths' ? 1 : roundTo === 'hundredths' ? 2 : 3;
                const placeLocalized = ths[roundTo];
                
                // Calculate the correct answer
                const correctValue = parseFloat(decimal).toFixed(decimalPlaces);
                
                questionData.text = round(decimal, placeLocalized);
                questionData.correctAnswer = correctValue;

                const options = [correctValue];
                
                while (options.length < 4) {
                    let incorrect = null;
                    
                    if (options.length === 1) {
                        // Incorrect Option 1: Rounded to a different (wrong) place
                        let wrongPlaces = decimalPlaces + 1;
                        if (wrongPlaces > 3) wrongPlaces = 1; 
                        
                        if (wrongPlaces === decimalPlaces) {
                             wrongPlaces = (decimalPlaces === 3) ? 1 : decimalPlaces + 1;
                        }
                        
                        incorrect = parseFloat(decimal).toFixed(wrongPlaces);
                        
                    } else if (options.length === 2) {
                        // Incorrect Option 2: The original number itself (or slightly truncated/expanded)
                        incorrect = parseFloat(decimal).toFixed(decimalPlaces + 2);

                    } else {
                        // Incorrect Option 3: Off by one unit of the target place
                        let factor = Math.pow(10, -decimalPlaces);
                        let offset = (Math.random() > 0.5 ? 1 : -1) * factor * 1;
                        
                        let potentialIncorrect = (parseFloat(correctValue) + offset);
                        
                        if (potentialIncorrect.toFixed(decimalPlaces) === correctValue) {
                            offset *= 2; 
                        }
                        incorrect = (parseFloat(correctValue) + offset).toFixed(decimalPlaces);
                    }
                    
                    // Filter: Must be unique, non-negative, and NOT the correct answer
                    if (incorrect !== null && !options.includes(incorrect.toString()) && parseFloat(incorrect) >= 0 && incorrect.toString() !== correctValue.toString()) {
                        options.push(incorrect.toString());
                    }
                }
                
                // Final unique check and random sort
                questionData.options = [...new Set(options)].slice(0, 4).sort(() => 0.5 - Math.random());
                break;
            }
        }
        questions.push(questionData);
    }
}

function startTimer() {
    let timeLeft = TIME_PER_QUESTION;
    elements.timerBar.style.transition = 'width 1s linear';
    elements.timerBar.style.width = '100%';

    timerInterval = setInterval(() => {
        timeLeft--;
        const percentage = (timeLeft / TIME_PER_QUESTION) * 100;
        elements.timerBar.style.width = `${percentage}%`;

        if (timeLeft <= 5) {
             elements.timerBar.style.backgroundColor = '#f44336'; // Red
        } else {
             elements.timerBar.style.backgroundColor = '#4caf50'; // Green
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleAnswer(null); // Time out
        }
    }, 1000);
}

function loadQuestion() {
    if (currentQuestionIndex >= TOTAL_QUESTIONS || currentQuestionIndex >= questions.length) {
        return endGame();
    }

    clearInterval(timerInterval);
    elements.feedback.textContent = '';
    
    const q = questions[currentQuestionIndex];
    elements.questionText.innerHTML = q.text; 
    elements.questionCounter.textContent = `${langData[currentLanguage].question} ${currentQuestionIndex + 1}/${TOTAL_QUESTIONS}`;
    
    elements.optionsContainer.innerHTML = '';
    q.options.forEach(option => {
        const button = document.createElement('button');
        button.className = 'option-button';
        button.textContent = option;
        button.onclick = () => handleAnswer(option);
        elements.optionsContainer.appendChild(button);
    });

    startTimer();
}

function handleAnswer(selectedOption) {
    clearInterval(timerInterval);
    const currentQuestion = questions[currentQuestionIndex];
    if (!currentQuestion) {
        currentQuestionIndex++;
        return loadQuestion();
    }
    
    const correct = currentQuestion.correctAnswer.toString();
    const isCorrect = selectedOption === correct;

    // Disable all options
    document.querySelectorAll('.option-button').forEach(btn => btn.onclick = null);

    if (isCorrect) {
        score++;
        elements.feedback.textContent = 'Correct! ✅';
        playSound(elements.correctSound);
    } else {
        elements.feedback.textContent = `Wrong! The answer was ${correct} ❌`;
        playSound(elements.wrongSound);
    }
    
    elements.scoreDisplay.textContent = `${langData[currentLanguage].score} ${score}`;

    // Proceed to next question after a brief delay
    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function endGame() {
    clearInterval(timerInterval);
    switchScreen(elements.certificateScreen);
    
    const percentage = Math.round((score / TOTAL_QUESTIONS) * 100);
    const data = langData[currentLanguage];

    // Certificate Content
    elements.certName.textContent = data.certName + playerName; 
    elements.certScore.textContent = data.certScore + `${score}/${TOTAL_QUESTIONS}`;
    elements.certPercent.textContent = data.certPercent + `${percentage}%`;

    let encouragementText;
    if (percentage >= 80) {
        encouragementText = data.encouragementGreat;
    } else if (percentage >= 50) {
        encouragementText = data.encouragementGood;
    } else {
        encouragementText = data.encouragementNeed;
    }
    elements.certEncouragement.textContent = encouragementText;

    // Save result
    saveResult(playerName, score, percentage);
}

function saveResult(name, score, percentage) {
    try {
        const results = JSON.parse(localStorage.getItem('decimalDashResults') || '[]');
        const date = new Date().toLocaleDateString(currentLanguage); 
        results.push({ name, score, percentage, date });
        localStorage.setItem('decimalDashResults', JSON.stringify(results));
    } catch (e) {
        console.error("Error saving to localStorage. Your browser might be in private mode.", e);
    }
}

function loadResults() {
    try {
        const results = JSON.parse(localStorage.getItem('decimalDashResults') || '[]');
        elements.resultsTableBody.innerHTML = '';

        results.forEach(res => {
            const row = elements.resultsTableBody.insertRow();
            row.insertCell().textContent = res.name;
            row.insertCell().textContent = `${res.score}/${TOTAL_QUESTIONS}`;
            row.insertCell().textContent = `${res.percentage}%`;
            row.insertCell().textContent = res.date;
        });

        switchScreen(elements.resultsScreen);
    } catch (e) {
        console.error("Error loading results from localStorage.", e);
        alert("Failed to load results. Data might be corrupted or storage is blocked.");
    }
}

function resetGame() {
    score = 0;
    currentQuestionIndex = 0;
    playerName = elements.playerNameInput.value.trim(); 
    questions = [];
    clearInterval(timerInterval);
}

// --- Event Listeners ---

// 1. Language Selection
elements.langButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        currentLanguage = e.target.dataset.lang;
        applyLocalization();
        switchScreen(elements.startScreen); 
    });
});

// 2. Start Game
elements.startButton.addEventListener('click', () => {
    playerName = elements.playerNameInput.value.trim();
    if (playerName.length < 2) {
        alert("Please enter a valid name (at least 2 characters).");
        return;
    }
    resetGame();
    generateQuestions();
    
    if (questions.length < TOTAL_QUESTIONS) {
        console.error("Not enough questions generated.");
        alert("Failed to generate questions. Try reloading the page.");
        return;
    }
    
    switchScreen(elements.gameScreen);
    loadQuestion();
});

// 3. Show Results
elements.showResultsButton.addEventListener('click', loadResults);
elements.backToStartButton.addEventListener('click', () => switchScreen(elements.startScreen));

// 4. Play Again
elements.playAgainButton.addEventListener('click', () => switchScreen(elements.startScreen));

// 5. Print Certificate
elements.printCertificateButton.addEventListener('click', () => {
    const certContent = document.querySelector('.certificate').outerHTML;
    
    // Simple print prep: inject temporary print styles and content
    document.body.innerHTML = `
        <style>
            .certificate {
                width: 800px; margin: 50px auto; border: 10px solid gold; padding: 40px; text-align: center;
                box-shadow: none; font-family: Arial, sans-serif;
            }
            @media print {
                body { background: none !important; }
                button, .game-button, .exit-button { display: none !important; }
            }
        </style>
        ${certContent}
    `;
    window.print();
    // Reload to restore the full game state and event listeners
    window.location.reload(); 
});

// 6. Exit Button with Data Reset Prompt 
elements.exitGame.addEventListener('click', () => {
    const data = langData[currentLanguage];
    
    // 1. Confirm exit
    if (confirm(data.exitConfirm)) {
        // 2. Ask if they want to clear data
        const clearData = confirm("Are you sure you want to clear ALL saved student data?");
        if (clearData) {
            localStorage.removeItem('decimalDashResults');
            alert("All student data cleared.");
        }
        
        // 3. Go back to language selection screen
        resetGame();
        switchScreen(elements.languageScreen);

    } else {
        // If the user cancels the exit
        return;
    }
});


// --- Initialization (Robust Start) ---
// Start on the language selection screen and apply default localization ONLY when the DOM is fully loaded.
document.addEventListener('DOMContentLoaded', () => {
    if (elements.languageScreen) {
        applyLocalization();
        switchScreen(elements.languageScreen);
    } else {
        console.error("DOM elements failed to load. Check your index.html IDs.");
    }
});