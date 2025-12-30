function showDateTime() {
    document.write("<h3>1. Current Date & Time</h3>");
    document.write(new Date() + "<hr>");
}
showDateTime();

function greetUser(firstName, lastName) {
    document.write("<h3>2. Greeting</h3>");
    document.write("Hello " + firstName + " " + lastName + "<hr>");
}
greetUser("Naveed", "Akhtar");

function addNumbers(a, b) {
    return a + b;
}
document.write("<h3>3. Sum</h3>");
document.write(addNumbers(5, 7) + "<hr>");

function calculator(num1, num2, operator) {
    if (operator === "+") return num1 + num2;
    if (operator === "-") return num1 - num2;
    if (operator === "*") return num1 * num2;
    if (operator === "/") return num1 / num2;
}
document.write("<h3>4. Calculator</h3>");
document.write(calculator(10, 5, "+") + "<hr>");

function square(num) {
    return num * num;
}
document.write("<h3>5. Square</h3>");
document.write(square(6) + "<hr>");

function factorial(num) {
    var fact = 1;
    for (var i = 1; i <= num; i++) {
        fact *= i;
    }
    return fact;
}
document.write("<h3>6. Factorial</h3>");
document.write(factorial(5) + "<hr>");

function counting(start, end) {
    document.write("<h3>7. Counting</h3>");
    for (var i = start; i <= end; i++) {
        document.write(i + " ");
    }
    document.write("<hr>");
}
counting(1, 10);

function calculateHypotenuse(base, perpendicular) {
    function calculateSquare(num) {
        return num * num;
    }
    return Math.sqrt(calculateSquare(base) + calculateSquare(perpendicular));
}
document.write("<h3>8. Hypotenuse</h3>");
document.write(calculateHypotenuse(3, 4) + "<hr>");

function rectangleArea(width, height) {
    return width * height;
}
document.write("<h3>9. Rectangle Area</h3>");
document.write(rectangleArea(5, 10) + "<br>");
var w = 7, h = 4;
document.write(rectangleArea(w, h) + "<hr>");

function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");
    return str === reversed;
}
document.write("<h3>10. Palindrome</h3>");
document.write(isPalindrome("madam") + "<hr>");

function capitalizeWords(str) {
    var words = str.split(" ");
    for (var i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }
    return words.join(" ");
}
document.write("<h3>11. Capitalize</h3>");
document.write(capitalizeWords("the quick brown fox") + "<hr>");

function longestWord(str) {
    var words = str.split(" ");
    var longest = "";
    for (var i = 0; i < words.length; i++) {
        if (words[i].length > longest.length) {
            longest = words[i];
        }
    }
    return longest;
}
document.write("<h3>12. Longest Word</h3>");
document.write(longestWord("Web Development Tutorial") + "<hr>");

function countLetter(str, letter) {
    var count = 0;
    for (var i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++;
        }
    }
    return count;
}
document.write("<h3>13. Letter Count</h3>");
document.write(countLetter("JSResourceS.com", "o") + "<hr>");

function calcCircumference(radius) {
    document.write("The circumference is " + (2 * Math.PI * radius) + "<br>");
}
function calcArea(radius) {
    document.write("The area is " + (Math.PI * radius * radius) + "<hr>");
}
document.write("<h3>14. Circle</h3>");
calcCircumference(5);
calcArea(5);
