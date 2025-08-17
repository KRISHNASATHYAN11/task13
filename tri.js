
//         * 
//       *   * 
//     *       *
//   *           *
// * * * * * * * * *

let rows = 5;  // Number of rows

for (let i = 1; i <= rows; i++) {
    let str = "";

    // Print spaces before stars
    for (let j = 1; j <= rows - i; j++) {
        str += "  ";
    }

    // Print stars and spaces inside
    for (let k = 1; k <= 2 * i - 1; k++) {
        // Print * at borders or last row
        if (k === 1 || k === 2 * i - 1 || i === rows) {
            str += "* ";
        } else {
            str += "  ";
        }
    }

    console.log(str);
}
