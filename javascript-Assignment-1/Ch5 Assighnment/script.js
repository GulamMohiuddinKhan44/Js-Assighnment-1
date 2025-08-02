var num1 = 10;

var num2 = 20;

var sum = num1 + num2;

document.write("Sum of  " + num1 + " and " + num2 + " is " + sum + "<br><br>");

// Question 2

var nume1 = "10"

var num2 = "40"

var subtraction = num1 - num2;

var multiplication = num1 * num2;

var division = num1 / num2;

var modulus = num1 % num2;

document.write("Number 1: " + num1 + "<br>");

document.write("Number 2: " + num2 + "<br><br>");

document.write("Subtraction: " + subtraction + "<br>");

document.write("Multiplication: " + multiplication + "<br>");

document.write("Division: " + division + "<br>");

document.write("Modulus: " + modulus + "<br><br><br><br>");

// Question3

var number;

document.write("Value after variable declaration is: " + number + "<br><br><br><br>");

number = 5;

number++;

document.write("Value after increment is: " + number + "<br>");

number += 7;

document.write("Value after addition is: " + number + "<br><br><br>");

number--;

document.write("Value after decreament is: " + number + "<br><br>");

number = number / 3;

document.write("The Reminder is: " + number + "<br><br>");

// Question 4

var numbers = 600;

numbers *= 5;

document.write("Total cost to buy 5 tickets to a movie is: " + numbers + "PKR" + "<br><br>");

// Question 5

var number = 5;

document.write("<h3>Multiplication Table of " + number + "</h3>");

for (var i = 1; i <= 10; i++) {
    document.write(number + " x " + i + " = " + (number * i) + "<br>");
}

// Question 6

var celsius = 25;

var fahrenheitFromC = (celsius * 9 / 5) + 32;
document.write(celsius + "°C is " + fahrenheitFromC + "°F<br>");

var fahrenheit = 77;

var celsiusFromF = (fahrenheit - 32) * 5 / 9;
document.write(fahrenheit + "°F is " + celsiusFromF + "°C" + "<br><br><br>");

// Question 7

var item1Price = 650;

var item2Price = 100;

var item1Quantity = 3;

var item2Quantity = 7;

var shippingCharges = 100;

var totalItem1 = item1Price * item1Quantity;

var totalItem2 = item2Price * item2Quantity;

var totalCost = totalItem1 + totalItem2 + shippingCharges;

document.write("<h3>Shopping Cart</h3>");

document.write("Price of item 1 is " + item1Price + "<br>");

document.write("Quantity of item 1 is " + item1Quantity + "<br>");

document.write("Price of item 2 is " + item2Price + "<br>");

document.write("Quantity of item 2 is " + item2Quantity + "<br>");

document.write("Shipping Charges " + shippingCharges + "<br><br>");

document.write("Total cost of your order is " + totalCost + "<br><br><br>");

// Question 8

var TotalMarks = 980;

var obtained = 804;

var percentage = (obtained / TotalMarks) * 100;

document.write("TotalMarks: " + TotalMarks + "<br>")

document.write("Marks obtained: " + obtained + "<br>")

document.write("Percentage: " + percentage + "<br><br><br>")

// Question 9

var totalPKR = (10 * 104.80) + (25 * 28);

document.write("<h1>Currency in PKR</h1>");

document.write("Total Currency in PKR: " + totalPKR + "<br><br><br>");

// Question 10

var result = ((10 + 5) * 10) / 2;

document.write("<h1>Math Expression Result</h1>");

document.write("Final Result: " + result + "<br><br><br>");

// Question 11

var currentYear = 2025;

var birthYear = 2010;

var age1 = currentYear - birthYear;

var age2 = age1 - 1;


document.write("<h1>Age Calculator</h1>");

document.write("Current Year: " + currentYear + "<br>");

document.write("Birth Year: " + birthYear + "<br>");

document.write("They are either " + age2 + " or " + age1 + " years old." + "<br><br>");

// Question 12  

var FavSnack = "FingerFries ";

var age = "15";

var MaximumAge = "90"

var AmountPerDay = "2"

var YearsRemaining = MaximumAge - age;

var TotalSnacks = YearsRemaining * 365 *  AmountPerDay;

document.write("You will need: " + AmountPerDay + FavSnack + "to last you until the rip old age of: " + MaximumAge)
