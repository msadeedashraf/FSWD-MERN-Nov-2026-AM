const dayjs = require("dayjs");

const student = {
    id: 1,
    name: "Alex",
    registeredAt: dayjs().format("YYYY-MM-DD HH:mm:ss")
};

console.log(student);