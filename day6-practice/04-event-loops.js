console.log('Start...');

setTimeout(() => {
    console.log("Timer completed");
}, 2000);

console.log('End...');

// Event Loop

/*
    The Event Loop helps Node.js decide when scheduled asynchronous callbacks can execute.
*/

/*
    Step 1: console.log("Start") enters the Call Stack.
    It executes and gets removed.

    Step 2: setTimeout() is encountered.
    Node.js registers the timer through its timer-handling mechanisms.

    Step 3: JavaScript doesn't wait for the timer.

    Step 4: console.log("End") executes.

    Step 5: After the timer becomes eligible, its callback can execute through the Event Loop.

*/