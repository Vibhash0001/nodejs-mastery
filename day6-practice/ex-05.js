console.log("A");

setTimeout(() => {
    console.log("B");

    process.nextTick(() => {
        console.log("C");
    });

}, 0);

Promise.resolve().then(() => {
    console.log("D");
});

process.nextTick(() => {
    console.log("E");

    Promise.resolve().then(() => {
        console.log("F");
    });
});

setImmediate(() => {
    console.log("G");
});

console.log("H");



//AHEDFBCG