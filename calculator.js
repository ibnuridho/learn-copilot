
#!/usr/bin/env node
const [,, cmd, a, b] = process.argv;
const x = Number(a), y = Number(b);
if (!cmd || Number.isNaN(x) || Number.isNaN(y)) { console.error('Usage: node calculator.js <add|sub|mul|div>  '); process.exit(1);
}
const ops = { add: (u,v) => u+v, sub: (u,v) => u-v, mul: (u,v) => u*v, div: (u,v) => (v===0 ? (()=>{console.error("Error: division by zero"); process.exit(2)})() : u/v),
};
if (!ops[cmd]) { console.error('Unknown command'); process.exit(1); }
console.log(opscmd);
