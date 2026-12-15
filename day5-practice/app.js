const  fs = require("fs");

fs.writeFile("student.txt", "Name: Vibhash\nBranch: CSE\n", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("Student information saved");

});

fs.readFile("student.txt", "utf-8", (err, data) => {
    if(err){
        console.log(err);
        return;
    }

    console.log(data);

});


fs.appendFile("student.txt", "Semester: 3\n", (err) => {
    if(err){
        console.log(err);
        return;
    }

    console.log("Student information updated!");

});

// Orders of execution can be unintensional cz all the three functions start working independently