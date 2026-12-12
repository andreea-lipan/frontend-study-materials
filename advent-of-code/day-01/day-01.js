// node way of reading input
const fs = require('fs');
const IDs = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/);

let freqs = {};

for (let item of IDs) {
    if (freqs[item] >= 1) {
        freqs[item]++;
    } else {
        freqs[item] = 1;
    }
}

sorted = Object.entries(freqs).sort((a, b) => a[1] - b[1]);

let total = Number(sorted[0][0]) * Number(sorted[1][0]) * Number(sorted[2][0]);

console.log(total);


// NOTES:

// comparison with NaN
// use !isNaN and not !== NaN --> WHY?

// why didnt these sortings works?
// const sorted = Array.from(freqs).sort((a, b) => a[1] - b[1]);
// sorted = new Map([...freqs.entries()].sort());
// what others ways to sort are there? for MAp and for map as {}
