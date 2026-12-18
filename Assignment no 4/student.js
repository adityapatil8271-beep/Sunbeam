// Student Management System

const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];
console.log("===== ALL STUDENT RECORDS =====");

for (let i = 0; i < students.length; i++) {

    console.log("Student ID:", students[i].id);
    console.log("Name:", students[i].name);
    console.log("Email:", students[i].email);
    console.log("Course:", students[i].course);
    console.log("Marks:", students[i].marks);
    console.log("City:", students[i].city);
    console.log("Active:", students[i].isActive);

    console.log("-----------------------------");

}
console.log(": Student Name, Email and Course");

const studentDetails = students.map((student) => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

console.log(studentDetails);

console.log(": MERN Stack Students");

const mernStudents = students.filter((student) => {
    return student.course === "MERN Stack";
});

console.log(mernStudents);
console.log(" Students Scoring More Than 75");

const passedStudents = students.filter((student) => {
    return student.marks > 75;
});

console.log(passedStudents);

console.log(": Find Student with ID 3");

const student = students.find((student) => {
    return student.id === 3;
});

console.log(student);

console.log(": Students Sorted by Marks (Descending)");

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudents);

console.log(": Student Names in Uppercase");

const upperNames = students.map((student) => {
    return student.name.toUpperCase();
});

console.log(upperNames);




