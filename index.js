// Random password generator

function generatePassword(length, includeSymbols, includeNumbers, includeLowercase, includeUppercase){
    const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
    const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const numberChars = '0123456789';
    const symbolChars = '!@#$%^&*()?-';
    
    let allowedChars = '';
    let password = '';

    allowedChars += includeSymbols ? symbolChars : '';
    allowedChars += includeNumbers ? numberChars : '';
    allowedChars += includeLowercase ? lowercaseChars : '';
    allowedChars += includeUppercase ? uppercaseChars : '';

    if(length <= 0){
        return `(Password length must be at least 1.)`;
    }

    if(allowedChars.length === 0){
        return `(At least 1 set of characters needs to be selected.)`;
    }

    for(let i = 0; i < length; i++){
        const randomIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[randomIndex];
    }
 
    return password;
}

const includeSymbols = true;
const includeNumbers = true;
const includeLowercase = true;
const includeUppercase = true;
const passwordLength = 12;

const password = generatePassword(passwordLength, includeSymbols, includeNumbers, includeLowercase, includeUppercase);

console.log(`Generated password: ${password}`);