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

let classNames = ["array1", "array2", "sum"];

for (let i = 0; i < classNames.length; i++) {
  let h1 = document.createElement("h1");
  h1.className = classNames[i];
  document.body.appendChild(h1);
}

document.querySelector(".array1").textContent =
  `Array 1 numbers is: ${array1.join(",")}`;
document.querySelector(".array2").textContent =
  `Array 2 numbers is: ${array2.join(",")}`;
document.querySelector(".sum").textContent = `Arrays sum is: ${sum}`;
