const a = Number(process.argv[2]);
const b = Number(process.argv[3]);

if(!Number.isFinite(a) || !Number.isFinite(b)){
    console.log("PLease enter both numbers");
    process.exit(1);
}

console.log(`addition = ${a + b}`)
console.log(`Subtraction = ${a - b}`);
console.log(`Multiplication = ${a * b}`);
if(b === 0){
    console.log("Can't divide by zero");
    process.exit(1);
} else {
    console.log(`Division = ${a / b}`);
}

process.exit(0);