const fs = require('fs');

// Create file
fs.writeFileSync('student.txt', 'Hello Student');

// Read file
console.log(fs.readFileSync('student.txt', 'utf8'));

// Update file
fs.appendFileSync('student.txt', '\nWelcome to Node.js');

// Read updated file
console.log(fs.readFileSync('student.txt', 'utf8'));

// Delete file
fs.unlinkSync('student.txt');

console.log("File deleted successfully");