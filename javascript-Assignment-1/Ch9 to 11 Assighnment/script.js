var city = prompt("Enter your city name:");

if (city.toLowerCase() === "karachi") {

    alert("Welcome to city of lights");

}

// Question 2

var gender = prompt("Enter your gender (male/female):");

if (gender.toLowerCase() === "male") {

    alert("Good Morning Sir.");

} else if (gender.toLowerCase() === "female") {

    alert("Good Morning Ma’am.");

}

// Question 3
var color = prompt("Enter traffic signal color (red/yellow/green):");

if (color.toLowerCase() === "red") {

    alert("Must Stop");

} else if (color.toLowerCase() === "yellow") {

    alert("Ready to move");

} else if (color.toLowerCase() === "green") {

    alert("Move now");

}

// Question 4

var subject1 = +prompt("Enter marks for Subject 1:");

var subject2 = +prompt("Enter marks for Subject 2:");

var subject3 = +prompt("Enter marks for Subject 3:");

var totalMarks = 300;

var obtainedMarks = subject1 + subject2 + subject3;

var percentage = (obtainedMarks / totalMarks) * 100;

var grade, remarks;

if (percentage >= 80) {

    grade = "A-one";

    remarks = "Excellent";

} else if (percentage >= 70) {

    grade = "B";

    remarks = "You need to improve";

} else if (percentage >= 60) {

    grade = "C";

    remarks = "Fair";

} else {

    grade = "Fail";

    remarks = "Sorry";

}

document.write("<h2>Marks Sheet</h2>");

document.write("Total marks: " + totalMarks + "<br>");

document.write("Marks obtained: " + obtainedMarks + "<br>");

document.write("Percentage: " + percentage.toFixed(2) + "%<br>");

document.write("Grade: " + grade + "<br>");

document.write("Remarks: " + remarks);

// Question 7

var secretNumber = 7;

var guess = +prompt("Guess the secret number (1 to 10):");

if (guess === secretNumber) {

    alert("Bingo! Correct answer");

} else if (guess + 1 === secretNumber || guess - 1 === secretNumber) {

    alert("Close enough to the correct answer");

} else {

    alert("Try again!");

}

// Question 8

var num = +prompt("Enter a number:");

if (num % 3 === 0) {

  alert(num + " is divisible by 3");

} else {

  alert(num + " is not divisible by 3");

}

// Question 9

var number = +prompt("Enter a number:");

if (number % 2 === 0) {

  alert(number + " is an even number");

} else {

  alert(number + " is an odd number");
  
}