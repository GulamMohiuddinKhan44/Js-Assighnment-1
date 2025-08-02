var age = "I am 15 Years old"

alert(age)

// Question 2

let visitCount = localStorage.getItem("visitCount");

if (visitCount === null) {
  visitCount = 1;
} else {
  visitCount = parseInt(visitCount) + 1;
}

localStorage.setItem("visitCount", visitCount);

alert("You have visited this site " + visitCount + " times.");

// Question 3

var birthyear = "Birthyear 2010"

document.write("My Birth years is 2010 \n ")
document.write("Data Type of my ddecleared Variable is Number")

// Question 4

var visitorName = "John Doe";

var productTitle = "T-shirt";

var quantity = 5;

var message = visitorName + " ordered " + quantity + " " + productTitle + "(s) on XYZ Clothing store.";

document.write("<b>" + message + "</b>");

