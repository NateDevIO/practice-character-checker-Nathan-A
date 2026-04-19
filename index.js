const readlineSync = require('readline-sync');

const userString = readlineSync.question('Enter a string: ');
const userIndex = readlineSync.questionInt('Enter an index: ');

if (userIndex < 0 || userIndex >= userString.length) {
  console.log('Index out of range');
} else {
  console.log(`The character at index ${userIndex} is: ${userString[userIndex]}`);
}
