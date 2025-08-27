const randomNumbersArray = (length=10) => {
    return Array.from(Array(length), () => Math.floor(Math.random() * 100));
};

const arr = randomNumbersArray();

console.log(`----- Arreglo generado -----`);
console.log(arr);

console.log(`----- Arreglo ordenado -----`);
console.log(arr.sort());



