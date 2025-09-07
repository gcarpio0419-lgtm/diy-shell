function handleEcho(message) {
  // Check if the message contains the \c sequence.
  // We search for '\\c' because '\' is an escape character in JS strings.
  const stopIndex = message.indexOf('\\c');

  if (stopIndex !== -1) {
    // Case 1: '\c' was found.
    // Get the part of the string before '\c'.
    const output = message.substring(0, stopIndex);
    
    // Write it to standard output without a newline.
    process.stdout.write(output);

  } else {
    // Case 2: Normal echo.
    // console.log automatically adds a newline.
    console.log(message);
  }
}

// --- How you would use it ---

// Simulates: echo -e "bla bla \c"
handleEcho("bla bla \\c"); 
// Output: bla bla (with no newline)

// Simulates: echo "hello world"
handleEcho("hello world"); 
// Output: hello world (with a newline)