const reverseString = (str) => {
    return str.split('').reverse().join('');
};

const str = "anitalavalatina";

console.log(`${str} - ${reverseString(str)}`);

