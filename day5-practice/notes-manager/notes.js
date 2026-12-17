const { writeFile, readFile, unlink } = require('fs');

function addNote(note, callback){
    writeFile('notes.txt', `${note}`, {flag: 'a' },(err) => {
        if(err){
            callback(err);
            return;
        }
        console.log('note created!');
        callback(null);
    });
}

function readNote(callback){
    readFile('notes.txt', 'utf-8', (err, data) => {
        if(err){
            callback(err);
            return;
        }
        
        callback(null, data);
    });
}

function deleteNotes(callback){
    unlink('notes.txt', (err) => {
        if(err){
            callback(err);
            return;
        }
        console.log('Notes deleted!');
        callback(null);
    })
}

module.exports = {
    addNote,
    readNote,
    deleteNotes
}