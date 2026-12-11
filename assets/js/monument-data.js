// MONUMENT DATA

const monuments = [
    {
        id: "ben-youssef",
        interestPoints: { A: 1, B: 3, C: 2 },
        typePoints: { A: 0, B: 4, C: 0 },
        minCost: 50,
        maxCost: 80
    },
    {
        id: "bahia-palace",
        interestPoints: { A: 1, B: 2, C: 3 },
        typePoints: { A: 0, B: 4, C: 0 },
        minCost: 100,
        maxCost: 140
    },
    {
        id: "volubilis",
        interestPoints: { A: 3, B: 0, C: 0 },
        typePoints: { A: 4, B: 0, C: 0 },
        minCost: 100,
        maxCost: 220
    },
    {
        id: "hassan-tower",
        interestPoints: { A: 3, B: 2, C: 1 },
        typePoints: { A: 1, B: 4, C: 0 },
        minCost: 0,
        maxCost: 0
    },
    {
        id: "chellah",
        interestPoints: { A: 2, B: 3, C: 1 },
        typePoints: { A: 4, B: 1, C: 0 },
        minCost: 70,
        maxCost: 120
    },
    {
        id: "ait-ben-haddou",
        interestPoints: { A: 2, B: 0, C: 3 },
        typePoints: { A: 0, B: 0, C: 4 },
        minCost: 0,
        maxCost: 100
    }
];

// Use the visitor’s interest when it fits the site. Otherwise, describe the
// kind of place they chose.
const recommendationMessages = {
    "ben-youssef": {
        default: "Ben Youssef Madrasa is a former religious school with hand-cut tiles and carved plaster.",
        B: "If you enjoy Islamic art and architecture, this former religious school is a good place to see hand-cut tiles and carved plaster.",
        C: "This former religious school is a good place to see traditional Moroccan crafts, from hand-cut tiles to carved wood."
    },
    "bahia-palace": {
        default: "Bahia Palace is a good fit if you’d like to visit a palace and see traditional Moroccan crafts, including tilework and painted wood."
    },
    volubilis: {
        default: "The ruins at Volubilis tell the story of a Roman city through its streets, public buildings and floor mosaics."
    },
    "hassan-tower": {
        default: "Hassan Tower and the old column bases tell the story of an unfinished mosque in Rabat."
    },
    chellah: {
        default: "At Chellah, you can explore the ruins of a Roman town and a royal burial site built centuries later.",
        B: "If you’re interested in both ruins and Islamic architecture, Chellah has a Marinid burial site with a large gate and a minaret.",
        C: "Chellah’s ruins offer a look at how the Marinids built a royal burial site, with defensive walls and a large gate."
    },
    "ait-ben-haddou": {
        default: "You chose a historic village, and Aït Ben Haddou is a good place to see earthen homes and defensive towers.",
        A: "Aït Ben Haddou is a historic village where earthen homes and towers tell the story of life on an old trade route.",
        C: "Aït Ben Haddou is a historic village where you can see how people in southern Morocco traditionally built homes and walls from earth."
    }
};

// BUDGET AND SCORING

function isWithinBudget(minCost, budgetAnswer) {
    if (budgetAnswer === "A") {
        return minCost < 100;
    }
    if (budgetAnswer === "B") {
        return minCost <= 250;
    }
    return budgetAnswer === "C";
}

function recommendMonument(interestAnswer, typeAnswer, budgetAnswer) {
    const answerChoices = ["A", "B", "C"];
    if (!answerChoices.includes(interestAnswer) ||
        !answerChoices.includes(typeAnswer) ||
        !answerChoices.includes(budgetAnswer)) {
        return null;
    }

    let bestMatch = null;
    let bestScore = 0;

    for (const monument of monuments) {
        // Only the lowest estimated price counts toward the budget.
        if (!isWithinBudget(monument.minCost, budgetAnswer)) {
            continue;
        }

        const score = monument.interestPoints[interestAnswer] + monument.typePoints[typeAnswer];

        if (bestMatch === null || score > bestScore) {
            bestMatch = monument;
            bestScore = score;
        } else if (score === bestScore && monument.minCost < bestMatch.minCost) {
            // A tied score favors cheaper entry. Equal prices keep the earlier monument.
            bestMatch = monument;
        }
    }

    return bestMatch;
}
