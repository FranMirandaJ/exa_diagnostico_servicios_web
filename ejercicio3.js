const reverseString = (str) => {
    return str.split('').reverse().join('');
};

const isPalindrome = (str) => {
    return str === reverseString(str);
};

const str = "ana";

console.log(`¿ "${str}" es un palíndromo ? : ${isPalindrome(str)}`);