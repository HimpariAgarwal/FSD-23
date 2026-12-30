const EventEmitter = require('events');
const event = new EventEmitter();

// Custom events
event.on('greet', () => {
    console.log("Hello! Welcome.");
});

event.on('exit', () => {
    console.log("Goodbye!");
});

event.emit('greet');
event.emit('exit');

// DOM-like event handling
event.on('click', () => {
    console.log("Button clicked!");
});

event.emit('click');

// Event Loop
console.log("Start");

setTimeout(() => {
    console.log("setTimeout executed");
}, 0);

setImmediate(() => {
    console.log("setImmediate executed");
});

process.nextTick(() => {
    console.log("nextTick executed");
});

console.log("End");