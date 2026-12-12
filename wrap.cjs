const fs = require('fs');
const s = fs.readFileSync('script.js', 'utf8');
const out = s.replace(/([\s\S]{1,240})/g, '$1\n');
fs.writeFileSync(process.env.TEMP + '\\script_wrapped.txt', out);
console.log(out.length, out.split('\n').length);
