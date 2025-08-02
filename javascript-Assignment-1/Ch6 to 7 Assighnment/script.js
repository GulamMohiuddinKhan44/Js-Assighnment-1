document.write("Result: " + "<br>")

var numbers = "10"

document.write("The Value of a is: " + numbers + "<br><br>")

document.write("............................................." + "<br><br><br>")


var number = "11"

document.write("The Value of ++a is: " + number + "<br>")

document.write("Now the value of a is: " + number + "<br><br><br>")

document.write("The value of a++ is: " + number + "<br>")

var num = "12"

document.write("Now the value of a is: " + num + "<br><br><br>")

document.write("The value of --a is: " + number + "<br>")

document.write("Now the value of a is: " + number + "<br><br><br>")

document.write("The value of a-- is: " + numbers + "<br>")

document.write("Now the value of a is: " + numbers + "<br><br><br><br>")

// Question 2

var a = 2, b = 1;

var num1 = --a;

var num2 = --b;

var num3 = ++b;

var num4 = b--;

var result = --a - --b + ++b + b--;

document.write("a is " + num1 + "<br>")

document.write("b is " + num2 + "<br>")

document.write("result is " + result + "<br><br><br><br>")

// Question 3

var UserName = prompt("What is your name?")

alert("Hello, " + UserName + " !Welcome to our Website.")

// Question 5

function showTable() {
    let num = document.getElementById("numberInput").value;
    num = num ? parseInt(num) : 5;

    let result = "";
    for (let i = 1; i <= 10; i++) {
        result += `${num} × ${i} = ${num * i}<br>`;
    }

    document.getElementById("output").innerHTML = result;
}

// Question 6

var English;

var Math;

var Urdu;

var TotalMarks = "100"