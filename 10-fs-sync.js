const { readFileSync, writeFileSync, appendFileSync, unlinkSync } = require('fs');

const first = readFileSync('./content/first.txt', 'utf8');
const second = readFileSync('./content/second.txt', 'utf8');

console.log('First file:', first);
console.log('Second file:', second);

writeFileSync('./content/result-sync.txt', `Here are the results: ${first}, ${second}`);
console.log('File written synchronously!');

appendFileSync('./content/result-sync.txt', `\nThis is appended text. Thank you!`);
console.log('File appended synchronously!');

// unlinkSync('./content/result-sync.txt');
// console.log('File deleted synchronously!');
