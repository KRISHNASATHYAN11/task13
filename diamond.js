//         * 
//       * * * 
//     * * * * * 
//   * * * * * * * 
// * * * * * * * * * 
//   * * * * * * * 
//     * * * * * 
//       * * * 
//         * 




let row = 9; // odd number for diamond height

// upper half including middle
for ( i = 1; i <= row; i += 2) {
   str = "";
  // spaces
  for ( j = 1; j <= (row - i) / 2; j++) {
    str += "  ";
  }
  // stars
  for ( j = 1; j <= i; j++) {
    str += "* ";
  }
  console.log(str);
}

// lower half
for ( i = row - 2; i >= 1; i -= 2) {
   str = "";
  // spaces
  for ( j = 1; j <= (row - i) / 2; j++) {
    str += "  ";
  }
  // stars
  for ( j = 1; j <= i; j++) {
    str += "* ";
  }
  console.log(str);
}