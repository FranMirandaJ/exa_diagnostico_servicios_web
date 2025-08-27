const randomNumbersArray = (length=10) => {
    return Array.from(Array(length), () => Math.floor(Math.random() * 100));
};

const arr = randomNumbersArray();

const filterGreaterThan = (num, arr) => {
    return arr.filter(i => i > num);
};

const userNumber = 50; // <------- hacer pruebas cambiando esta variable

console.log(`----- Arreglo generado -----`);
console.log(arr);

console.log(`------ Arreglo filtrado números mayores a ${userNumber} ------`);
console.log(filterGreaterThan(userNumber, arr));


