let array1 = [];
let array2 = [];

let array1Length = +prompt("Enter the length of Array 1.");
for (let i = 0; i < array1Length; i++) {
  array1.push(+prompt("Enter a number."));
}

let array2Length = +prompt("Enter the length of Array 2.");
for (let i = 0; i < array2Length; i++) {
  array2.push(+prompt("Enter a number."));
}

/*
                                                Old method
 let allArrays = array1.concat(array2);
*/

// Modern method
let allArrays = [...array1, ...array2];

function sumArrays(array) {
  let sum = 0;
  for (let i = 0; i < array.length; i++) {
    sum += array[i];
  }
  return sum;
}

console.log(sumArrays(allArrays));
