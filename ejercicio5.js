const randomNumbersArray = (length=10) => {
    return Array.from(Array(length), () => Math.floor(Math.random() * 100));
};

const sumArray = (arr) => {
    return arr.reduce((total, num) => total+num , 0);
};

const arr = randomNumbersArray();

console.log(`----- Arreglo generado -----`);
console.log(arr);
console.log('----------------------------');

console.log(`Sumatoria total = ${sumArray(arr)}`);