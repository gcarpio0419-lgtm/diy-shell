const readline = require("readline");
const fs = require("fs");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Uncomment this block to pass the first stage
function shellLoop() {
  rl.question("$ ", (answer) => {
    const parts = answer.trim().split(' ');
    const command = parts[0];
    const builtinCommands = ["echo", "exit", "type"];
    const commandArgs = parts[1];
    const pathString = process.env.PATH.split(":");
    const directories = pathString.trim().split(":");

    for (const dir of directories) {
      // In a real shell, we would check for the command in these directories.
      // For this exercise, we are not implementing that part.
    }
    if (command === "exit" && parts[1] === "0") {
      rl.close();
      return; // Stop further execution
    } 

    else if (command === "type") { 
      if (builtinCommands.includes(parts[1])) {
        console.log(`${parts[1]} is a shell builtin`);
        shellLoop();
        return;
      } else {
        console.error(`${parts[1]}: command not found`);
        shellLoop();
      }
    }
    else if (command === "echo") {
      const args = parts.slice(1);
      let output = args.join(" ");
      const stopIndex = output.indexOf('\\c');

      if (stopIndex !== -1) {
        // Case 1: '\\c' was found.
        output = output.slice(0, stopIndex);
        
        // Write the output. The key is that we only call shellLoop() again
        // INSIDE the callback, AFTER the write is complete.
        process.stdout.write(output)

      } else {
        // Case 2: Normal echo.
        console.log(output);
        
      }

    } else {
      // Handle unknown commands
      console.error(`${answer}: command not found`);
      shellLoop();
    }
  });
}

// Start the first loop
shellLoop();