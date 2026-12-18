console.log('Start!');

process.nextTick(() => {
    console.log('Next tick!');
});

Promise.resolve().then(() => {
    console.log('Promise...');
});

setTimeout(() => {
    console.log('Timer end');
}, 1000);

console.log('End');