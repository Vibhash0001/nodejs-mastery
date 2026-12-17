const  fs = require("fs");

fs.writeFile("student.txt", "Name: Vibhash\nBranch: CSE\n", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("Student information saved");

    fs.readFile("student.txt", "utf-8", (err, data) => {
        if(err){
            console.log(err);
            return;
        }

        console.log(data);

        fs.appendFile("student.txt", "Semester: 3\n", (err) => {
            if(err){
                console.log(err);
                return;
            }
            console.log("Student information updated!");

            fs.rm('student.txt', (err) => {
                if(err){
                    console.log(err.message);
                    return;
                }

                console.log("File deleted")
            });

        });

    });

});



// Orders of execution will be acc to us as every fn wait to complete the prev one
// This is called callback hell


