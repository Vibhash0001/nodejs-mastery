const  fs = require("fs");

fs.writeFileSync("message.txt", "Message written!");
console.log("File created");

console.log("Start");

fs.readFile("message.txt", "utf-8", (err, data) => 
{
    if(err){
        console.log(err);
        return;
    }
    console.log(data);
});

console.log("Finished");
