


// * 
// * * 
// *   *
// *     *
// * * * * *

let rows = 5;

for (let i = 1; i <= rows; i++) {
    let str = "";

    for (let j = 1; j <= i; j++) {
        // Print star for first column, last column, or last row
        if (j === 1 || j === i || i === 5) {
            str += "* ";
        } else {
            str += "  "; // space inside
        }
    }

    console.log(str);
}

