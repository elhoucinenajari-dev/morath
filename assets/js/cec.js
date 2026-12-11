// MOBILE NAVIGATION

function setUpNavigation() {
    const navigation = document.querySelector(".navigation");
    const menuButton = navigation.querySelector(".menu-toggle");
    const menuLinks = document.getElementById("nav-links");
    const mobileScreen = window.matchMedia("(max-width: 720px)");

    function setMenuOpen(isOpen) {
        menuButton.setAttribute("aria-expanded", String(isOpen));
        menuLinks.hidden = mobileScreen.matches && !isOpen;
    }

    function closeMenu() {
        setMenuOpen(false);
        menuButton.focus();
    }

    function updateMenuForScreenSize() {
        const focusWasInMenu = menuLinks.contains(document.activeElement);
        const focusWasOnButton = document.activeElement === menuButton;

        menuButton.hidden = !mobileScreen.matches;
        setMenuOpen(false);

        if (mobileScreen.matches && focusWasInMenu) {
            menuButton.focus();
        } else if (!mobileScreen.matches && focusWasOnButton) {
            menuLinks.querySelector("a").focus();
        }
    }

    menuButton.addEventListener("click", function () {
        setMenuOpen(menuLinks.hidden);
    });

    menuLinks.addEventListener("click", function (event) {
        if (mobileScreen.matches && event.target.closest("a")) {
            closeMenu();
        }
    });

    navigation.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && mobileScreen.matches && !menuLinks.hidden) {
            closeMenu();
        }
    });

    mobileScreen.addEventListener("change", updateMenuForScreenSize);
    updateMenuForScreenSize();
}

// QUESTIONNAIRE

function setUpQuiz(form) {
    const questions = form.querySelectorAll(".quiz-question");
    const progressBars = form.querySelectorAll(".progress-bars span");
    const questionCounter = document.getElementById("question-count");
    const previousButton = document.getElementById("quiz-previous");
    const nextButton = document.getElementById("quiz-next");
    const quizMessage = document.getElementById("quiz-message");
    const lastQuestionIndex = questions.length - 1;
    const totalQuestions = String(questions.length).padStart(2, "0");
    let questionIndex = 0;
    const pageOptions = new URLSearchParams(window.location.search);
    let shouldRetake = pageOptions.has("retake");

    function currentQuestionHasAnswer() {
        return questions[questionIndex].querySelector("input:checked") !== null;
    }

    function updateNextButton() {
        nextButton.disabled = !currentQuestionHasAnswer();
    }

    function showQuestion(moveFocus) {
        for (let index = 0; index < questions.length; index++) {
            questions[index].hidden = index !== questionIndex;
            progressBars[index].classList.toggle("is-complete", index < questionIndex);
            progressBars[index].classList.toggle("is-current", index === questionIndex);
        }

        const currentNumber = String(questionIndex + 1).padStart(2, "0");
        questionCounter.textContent = `Question ${currentNumber} / ${totalQuestions}`;

        quizMessage.textContent = "";
        previousButton.disabled = questionIndex === 0;
        nextButton.textContent = questionIndex === lastQuestionIndex
            ? "Show my recommendation"
            : "Continue";

        updateNextButton();
        if (moveFocus) {
            questions[questionIndex].querySelector("legend").focus();
        }
    }

    function handleQuizSubmit(event) {
        event.preventDefault();
        if (!currentQuestionHasAnswer()) {
            return;
        }

        if (questionIndex < lastQuestionIndex) {
            questionIndex++;
            showQuestion(true);
            return;
        }

        // FormData reads all three answers, including ones on hidden questions.
        const formAnswers = new FormData(form);
        const interestAnswer = formAnswers.get("question-1");
        const typeAnswer = formAnswers.get("question-2");
        const budgetAnswer = formAnswers.get("question-3");
        const recommendedMonument = recommendMonument(interestAnswer, typeAnswer, budgetAnswer);

        if (!recommendedMonument) {
            quizMessage.textContent = "No monument fits your budget. Try a different budget.";
            return;
        }

        const answerCode = interestAnswer + typeAnswer + budgetAnswer;
        window.location.assign(`monuments.html?recommendation=${answerCode}#${recommendedMonument.id}`);
    }

    form.addEventListener("submit", handleQuizSubmit);
    form.addEventListener("change", function () {
        quizMessage.textContent = "";
        updateNextButton();
    });
    previousButton.addEventListener("click", function () {
        questionIndex--;
        showQuestion(true);
    });

    showQuestion(false);
    form.hidden = false;
    window.addEventListener("pageshow", function () {
        // Reset after the browser has had a chance to restore old form values.
        if (shouldRetake) {
            form.reset();
            questionIndex = 0;
            showQuestion(true);
            shouldRetake = false;
        } else {
            updateNextButton();
        }
    });
}

// MONUMENT PRICES AND RECOMMENDATION

function showVisitCosts() {
    for (const monument of monuments) {
        const monumentSection = document.getElementById(monument.id);
        const costLine = monumentSection.querySelector(".monument-cost");
        let price = monument.minCost;
        if (monument.minCost !== monument.maxCost) {
            price = `${monument.minCost}–${monument.maxCost}`;
        }
        costLine.querySelector("[data-cost]").textContent = `${price} MAD / person`;
        costLine.hidden = false;
    }
}

function explainRecommendation(monument, interest, budget) {
    const messages = recommendationMessages[monument.id];
    const reason = messages[interest] || messages.default;
    let cost = `The lowest estimated visit cost is ${monument.minCost} MAD`;

    if (monument.minCost === 0) {
        cost = "Basic entry is free";
    }

    if (budget !== "C") {
        cost += ", so it fits your budget";
    }

    return `${reason} ${cost}.`;
}

function showRecommendation(note) {
    const addressOptions = new URLSearchParams(window.location.search);
    const answerCode = addressOptions.get("recommendation");
    if (!answerCode || answerCode.length !== 3) {
        return;
    }

    const interest = answerCode[0];
    const type = answerCode[1];
    const budget = answerCode[2];
    // A bookmark must contain both valid answers and the matching monument ID.
    const match = recommendMonument(interest, type, budget);
    if (!match || window.location.hash !== `#${match.id}`) {
        return;
    }

    const monumentSection = document.getElementById(match.id);
    const monumentHeading = monumentSection.querySelector("h2");
    const monumentImage = monumentSection.querySelector("img");
    monumentImage.fetchPriority = "high";
    monumentImage.loading = "eager";
    note.querySelector(".recommendation-reason").textContent = explainRecommendation(match, interest, budget);
    monumentHeading.after(note);
    note.hidden = false;
    monumentSection.classList.add("is-recommended");

    // Move keyboard focus after placing the note. The outline fades separately.
    requestAnimationFrame(function () {
        monumentHeading.tabIndex = -1;
        monumentHeading.focus({ preventScroll: true });
        monumentSection.scrollIntoView({ behavior: "instant" });
    });
    window.setTimeout(function () {
        monumentSection.classList.remove("is-recommended");
    }, 4500);
}

// START THE FEATURES USED ON THIS PAGE

setUpNavigation();

const quizForm = document.getElementById("recommendation-form");
if (quizForm) {
    setUpQuiz(quizForm);
}

const recommendationNote = document.getElementById("recommendation-note");
if (recommendationNote) {
    showVisitCosts();
    showRecommendation(recommendationNote);
}
