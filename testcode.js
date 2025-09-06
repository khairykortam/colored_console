// testConsole.js

const readline = require('readline');
const { createConsole } = require('./colorConsole');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question('Enter a color (red, green, blue): ', (color) => {
  try {
    const consoleInstance = createConsole(color);

    rl.question('Enter a message to print: ', (message) => {
      consoleInstance.log(message);
      rl.close();
    });

  } catch (err) {
    console.error(err.message);
    rl.close();
  }
});

