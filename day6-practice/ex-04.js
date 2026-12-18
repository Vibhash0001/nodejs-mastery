const { readFile } = require('fs');

console.log('Start...');

readFile('msg.txt', 'utf-8', (err, data) => {

    if (err) {
        console.log(err.message);
        return;
    }
    console.log(data);

    setTimeout(() => {
        console.log('Timer end!');
    }, 0)

    setImmediate(() => {
        console.log('Immediate');
    })
})


console.log('End!!!');