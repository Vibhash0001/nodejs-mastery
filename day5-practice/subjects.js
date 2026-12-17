const { readFile, writeFile, appendFile } = require('fs');

writeFile('subjects.txt', 'Subject 1: Physics\nSubject 2: Chemistry\nSubject 3: Math', (err) => {
    if(err) throw err;
    else console.log('Subjects saved!');

    readFile('subjects.txt', 'utf-8', (err, data) => {
        if(err) throw err;
        else console.log(data);

        appendFile('subjects.txt', '\nSubject 4: Bio\nSubject 5: English', (err) => {
            if(err) throw err;
            else console.log('Subjects update!');

            readFile('subjects.txt', 'utf-8', (err, data) => {
                if(err) throw err;
                else console.log(data);
            })
        })
    })
})