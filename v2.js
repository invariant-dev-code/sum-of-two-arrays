const getArray = (name) => {
  const length = +prompt(`Enter the length of ${name}.`);
  const arr = [];

  for (let i = 0; i < length; i++) {
    arr.push(+prompt(`Enter a number for ${name}:`));
  }

  return arr;
};

const array1 = getArray("Array 1");
const array2 = getArray("Array 2");

const allArrays = [...array1, ...array2];

const sum = allArrays.reduce((acc, num) => acc + num, 0);

console.log(sum);
