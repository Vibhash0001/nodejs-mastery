console.log('Start...');

setTimeout(() => {
    console.log("Timer completed");
}, 0);

console.log('End...');

// Callback Queue

/*
Even though the timer is zero but its callback doesn't immediately execute.

Why?

Because synchronous JavaScript must finish first.
*/