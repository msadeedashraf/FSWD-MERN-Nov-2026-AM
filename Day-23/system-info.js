const os = require("node:os");

console.log("Computer Information");
console.log("--------------------");

console.log("Hostname:", os.hostname());
console.log("Platform:", os.platform());
console.log("Architecture:", os.arch());
console.log("CPU Cores:", os.cpus().length);
console.log("Home Directory:", os.homedir());

console.log(
    "Total RAM:",
    (os.totalmem() / 1024 ** 3).toFixed(2),
    "GB"
);

console.log(
    "Free RAM:",
    (os.freemem() / 1024 ** 3).toFixed(2),
    "GB"
);