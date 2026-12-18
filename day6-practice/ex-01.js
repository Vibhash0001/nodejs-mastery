console.log("Program started!");

setTimeout(() => {
    console.log('Timer executed!');
}, 1000);

Promise.resolve().then(() => {
    console.log('Promise Executed!');
}) ;

console.log('Program Finished!');