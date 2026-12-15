// node way of reading input
const fs = require('fs');
const lines = fs.readFileSync('input.txt', 'utf8').trim().split(/\r?\n/);

const matrix = [];
for (const [r, line] of lines.entries()) {
    matrix[r] = [];
    for (const [c, char] of [...line].entries()) { //[...lines] spread the chars into array
        matrix[r][c] = char;
    }
}

// Or can use this one-liner
// const matrix = lines.map(line => line.split(''));

// console.log(matrix);

function isPound(x) {
    return x === '#';
}

function checkSquare(matrix, i, j, size) {
    return (
        isPound(matrix[i][j]) &&
        isPound(matrix[i + size][j]) &&
        isPound(matrix[i][j + size]) &&
        isPound(matrix[i + size][j + size])
    );
}

function checkSquares(i, j) {
    let size = 1;
    while (size < len - i) {
        if (checkSquare(matrix, i, j, size)) {
            counter++;
        }
        size++;
    }
}

let len = matrix.length
let counter = 0;

for (let i = 0; i < len; i++) {
    for (let j = 0; j < len; j++) {
        if (matrix[i][j] === '#') {
            checkSquares(i, j);
        }
    }

}

console.log(counter)

