const yob = Number(process.argv[2]);

const currentYear = new Date().getFullYear();

if(yob > currentYear || yob < 1930 || !Number.isFinite(yob)){
    console.log("Please enter valid year of birth");
    process.exit(1);
}
const age = currentYear - yob;


console.log(`Your age: ${age}`);
process.exit(0);