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

let freqs = new Map([['r', 0], ['v', 0], ['b', 0], ['g', 0], ['y', 0], ['o', 0]]);

for (let nextStep of path) {
    freqs.set(nextStep, freqs.get(nextStep) + 1);
}

console.log(freqs);
// output: --> WHY? this output? when i had just new Map si bagam fiecare elem
// manual, nu arata asa. era gen lista cu perechi. whats the =>?
// Map(6) {
//     'r' => 150,
//         'o' => 258,
//         'y' => 115,
//         'g' => 262,
//         'b' => 0,
//         'v' => 197
// }

for (let i of freqs) {
    // console.log(i, (i[1] >=2 ? i[1]-1: i[1]) * 6 + 1)
    let step = 0;

    if (i[0] === 'r') {
        step += i[1] * 6;
    } else {
        if (i[1] !== 0) {
            step = calculateDistance(currentStep, i[0]);
            console.log("step", step)
            currentStep = i[0];
        }
        if (i[1] > 1) {
            step += (i[1] - 1) * 6;
        }
    }

    totalSteps += step;

    console.log(i, step)


    // currentStep = i[0];
}

console.log(totalSteps);

6
3