const name = process.argv[2];
const clg = process.argv[3];
const branch = process.argv[4];
const sem = process.argv[5];

console.log(name);
console.log(clg);
console.log(branch);
console.log(sem);

console.log(process.version);
console.log(process.platform);
console.log(process.cwd());
console.log(`Welcome to node.js ${name}`);

process.exit(0);