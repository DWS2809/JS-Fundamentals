const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question('What is your name? ', (userName) => {
    readline.question('How old are you? ', (userAge) => {
        userAge = Number(userAge);
        let currentYear = new Date().getFullYear();
        let yearofBirth = currentYear - userAge;

        console.log(`Hello ${userName}!, you were born in the ${yearofBirth}.`);
        readline.close();
    })
});
