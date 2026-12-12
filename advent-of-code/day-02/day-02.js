// roygbv roygbv
// r 1
// o 2
// y 3
// g 4
// b 5
// v 6

// greater: goalPos - myPos
// less or eq: 6 - myPos + goalPos

let colors = new Map([['r', 1], ['o', 2], ['y', 3], ['g', 4], ['b', 5], ['v', 6]]);

// node way of reading input
const fs = require('fs');
const path = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/)[0];

let totalSteps = 0;
let currentStep = 'r';

function calculateDistance(currentStep, nextStep) {
    // within current roygbv
    if (colors.get(nextStep) > colors.get(currentStep)) {
        return colors.get(nextStep) - colors.get(currentStep);
    }
    // in the next roygbv
    return 6 - colors.get(currentStep) + colors.get(nextStep);
}

for (let nextStep of path) {
    let dist = calculateDistance(currentStep, nextStep);
    totalSteps += dist;
    currentStep = nextStep;
}

console.log(totalSteps);
