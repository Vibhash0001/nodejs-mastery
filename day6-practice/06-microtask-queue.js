console.log('First...1');

setTimeout(() => {
    console.log('Timer completed');
}, 0);

Promise.resolve().then(() => {
    console.log("Promise1");
});

console.log("End...1");


// Microtasks Queue

/*
    Execution order:
    1. Start executes.
    2. Timer is scheduled.
    3. Promise callback is scheduled.
    4. End executes.
    5. Synchronous execution finishes.
    6. Promise microtask executes.
    7. Timer callback executes when its phase is reached.
*/



console.log('First...2');

process.nextTick(() => {
    console.log('Next tick!!!');
}, 0);

Promise.resolve().then(() => {
    console.log("Promise-2");
});

console.log("End...2");

/*
    1. Synchronous code executes first.
    2. Node.js processes the process.nextTick() queue.
    3. Promise microtasks are processed.
    4. Node.js continues with the event loop.
*/