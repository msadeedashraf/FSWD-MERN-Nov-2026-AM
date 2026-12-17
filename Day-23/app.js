
/*
const students = [];

students.push({
    id: 1,
    name: "Alex",
    program: "Web Development"
});

console.log(students);
*/


//Write information to a file
const fs = require("node:fs");

const students = [
    {
        id: 1,
        name: "Alex",
        program: "Web Development"
    }
];

fs.writeFileSync(
    "students.json",
    JSON.stringify(students, null, 2)
);

console.log("Student information saved.");


//To Read the student.json

const data = fs.readFileSync("students.json", "utf8");

const students_json = JSON.parse(data);

console.table(students_json);


/*
const {calculateGrade , hasPassed} = require("./grading");


const students = [
    { name: "Alex", marks: 85 },
    { name: "Sarah", marks: 92 },
    { name: "David", marks: 45 }
];

students.forEach(student => {
    const grade = calculateGrade(student.marks);

    console.log(`${student.name}: ${grade}`);
});



console.log(calculateGrade(85));
console.log(hasPassed(45));
*/

/*
const student = {
    name: "Alex",
    age: 21,
    program: "Software Development"
};

console.log("Student Management System");
console.log(student);


console.log(process.version);
console.log(process.platform);

*/