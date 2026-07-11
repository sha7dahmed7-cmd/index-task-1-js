// Ask the user for student information
let studentName = prompt("Enter Student Name:");
let age = Number(prompt("Enter Age:"));
let grade = Number(prompt("Enter Grade:"));
let favoriteSubject = prompt("Enter Favorite Subject:");

// Arithmetic Operator
let bonusGrade = grade + 5;

// Comparison Operator
let passed = bonusGrade >= 50;

// Logical Operator
let excellentStudent = bonusGrade >= 90 && age >= 18;

// Student type
let studentType;

if (age >= 18) {
    studentType = "Adult Student";
} else {
    studentType = "Young Student";
}

// Display data
document.getElementById("studentCard").innerHTML =
`
<h2>Welcome ${studentName}</h2>
<p><b>Student Name:</b> ${studentName}</p>
<p><b>Age:</b> ${age}</p>
<p><b>Grade:</b> ${grade}</p>
<p><b>Favorite Subject:</b> ${favoriteSubject}</p>
<p><b>Grade After Bonus:</b> ${bonusGrade}</p>
<p><b>Passed:</b> ${passed}</p>
<p><b>Excellent Student:</b> ${excellentStudent}</p>
<p><b>Student Type:</b> ${studentType}</p>
`;

// typeof
console.log(typeof studentName);
console.log(typeof age);
console.log(typeof grade);

// Button Function
function showMessage() {
    alert("Keep Going!");
}