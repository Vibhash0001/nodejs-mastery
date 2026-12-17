const { addNote, readNote, deleteNotes } = require('./notes.js');

const note1 = '1. Complete the day 5 exersices\n'; 
const note2 = '2. Start the day 6 lecture\n';

addNote(note1, (err) => {
    if(err){
        console.log(err.message);
        return;
    }

    readNote((err, data) => {
        if(err){
            console.log(err.message);
            return;
        }

        console.log(data);

        addNote(note2, (err) => {
            if(err){
                console.log(err.message);
                return;
            }


            readNote((err, data) => {
                if(err){
                    console.log(err.message);
                    return;
                }

                console.log(data);

                deleteNotes((err) => {
                    if(err){
                        console.log(err.message);
                        return;
                    }

                });

            });

        });


    });
});