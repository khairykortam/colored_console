// colorConsole.js

class ColorConsole {
  log(msg) {
    // Empty method to be overridden
  }
}

class RedConsole extends ColorConsole {
  log(msg) {
    console.log('\x1b[31m%s\x1b[0m', msg); // Red
  }
}

class BlueConsole extends ColorConsole {
  log(msg) {
    console.log('\x1b[34m%s\x1b[0m', msg); // Blue
  }
}

class GreenConsole extends ColorConsole {
  log(msg) {
    console.log('\x1b[32m%s\x1b[0m', msg); // Green
  }
}

// Factory function
function createConsole(color) {
  switch (color.toLowerCase()) {
    case 'red':
      return new RedConsole();
    case 'blue':
      return new BlueConsole();
    case 'green':
      return new GreenConsole();
    default:
      throw new Error('Unknown color: ' + color);
  }
}

// Export for CLI usage
module.exports = {
  createConsole
};

