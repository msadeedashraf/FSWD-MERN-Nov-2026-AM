const dayjs = require("dayjs");

console.log("My first npm application");
console.log(dayjs().format("YYYY-MM-DD"));
//console.log('Sadeed')



const student = {
    id: 1,
    name: "Alex",
    registeredAt: dayjs().format("YYYY-MM-DD HH:mm:ss")
};

console.log(student);