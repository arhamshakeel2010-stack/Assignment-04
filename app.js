
/////////////// task1 ////////////////////
// var firstname = ["ali", "bilal"];
// var lastNames = ["hadi","arham"];

// for (var i = 0; i < firstname.length; i++){
//     for (var j = 0; j < lastNames.length; j++){

//         console.log(firstname[i] + " " + lastNames[j]);
//     }
// }






/////////////////// task 2 ///////////////
// var city = prompt ("Enter your city name:");
// var upper = city. toUpperCase();
// var lower = city.toLowerCase();

// console.log("uppercase: " + upper);
// console.log("Lowercase: " + lower);






//////////////////// task 3 //////////////////
// var product = "javascript";
// console.log("Total length: " + product.length);

// var result = product.slice(0 , 4);
// console.log("First 4 characters; " + result);







//////////////// task 4 //////////////
// var sentence = "I am learning javascript programming";

// var position = sentence.indexOf("javascript");

// if(position !== -1){
//     console.log("word found at index:" + position);
// }else {
//      console.log("Not found");
// }








///////////////// task 4 /////////////////
// var name = "Arham";

// var first = name.charAt(0);
// var middle = name.charAt(Math.floor(name.length / 2));
// var last = name.charAt(name.length - 1);

// console.log("First Character: " + first);
// console.log("Middle Character: " + middle);
// console.log("Last Character: " + last);







///////////////////// task 5 ////////////////////
// var sentence = "This is a bad day. Bad weather too.";

// var result1 = sentence.replace("bad", "good");

// var result2 = sentence.replaceAll("bad", "good");

// console.log("Using replace: " + result1);
// console.log("Using replaceAll: " + result2);






/////////////// task 6 ////////////////////
// var name = prompt("Enter your name:");

// var cleanName = name.trim().toLowerCase();

// cleanName = cleanName.replace(/\b\w/g, function(letter) {
//     return letter.toUpperCase();
// });

// let message = prompt("Enter a message:");

// message = message.replace(/spam/gi, "***");

// console.log("Your Name: " + cleanName);
// console.log("Clean Message: " + message);






///////////////// task 7 ///////////////
// let numbers = [4.6, 4.2, -2.5];

// for (let i = 0; i < numbers.length; i++) {

//     console.log("Number: " + numbers[i]);

//     console.log("Round: " + Math.round(numbers[i]));

//     console.log("Floor: " + Math.floor(numbers[i]));

//     console.log("Ceil: " + Math.ceil(numbers[i]));

// }







/////////////////// task 8 ////////////////
// var dice = Math.floor(Math.random() * 6) + 1;

// var token = Math.floor(Math.random() * 100) + 1;

// console.log("Dice Number: " + dice);

// console.log("Random Token: " + token);





//////////////////// task 9 ////////////////
// var value1 = "45";
// var value2 = "19.99";

// var num1 = parseInt(value1);
// var num2 = parseFloat(value2);

// var total = num1 + num2;

// console.log("Integer: " + num1);
// console.log("Decimal: " + num2);
// console.log("Addition: " + total);










////////////////////// task 10 //////////////////
// var value = "120";

// var number = Number(value);

// console.log(number);
// console.log(typeof number);

// var newValue = (120).toString();

// console.log(newValue);
// console.log(typeof newValue);






/////////////////// task 11 ///////////////
// var price = 123.45678;

// var result = price.toFixed(2);

// console.log("Original Price: " + price);

// console.log("Final Price: " + result);






/////////////////// task 11 //////////////////
// var price = Number(prompt("Enter item price:"));

// var quantity = Number(prompt("Enter quantity:"));

// var subtotal = price * quantity;

// var discount = subtotal * 0.10;

// var afterDiscount = subtotal - discount;

// var tax = afterDiscount * 0.05;

// var total = afterDiscount + tax;

// var coupon = Math.floor(Math.random() * 10) + 1;

// console.log("Subtotal: " + subtotal.toFixed(2));

// console.log("Discount: " + discount.toFixed(2));

// console.log("Tax: " + tax.toFixed(2));

// console.log("Final Total: " + total.toFixed(2));

// console.log("Lucky Coupon: " + coupon);













/////////////////////// task 12 ////////////////////
// var currentDate = new Date();

// console.log("Current Date and Time:");

// console.log(currentDate);





////////////////////// task 13 //////////////////
// var today = new Date();

// var year = today.getFullYear();

// var month = today.getMonth();

// var day = today.getDay();

//  hours = today.getHours();

// var minutes = today.getMinutes();

// console.log("Year: " + year);
// console.log("Month Index: " + month);
// console.log("Day of Week: " + day);
// console.log("Hours: " + hours);
// console.log("Minutes: " + minutes);






////////////////// task 14 ///////////////////
// var eventDate = new Date("December 25, 2026");

// var currentDate = new Date();

// var difference = eventDate - currentDate;

// console.log("Event Date: " + eventDate);

// console.log("Difference in milliseconds: " + difference);



/////////////////////// task 15 //////////////////////
// var myDate = new Date("December 25, 2026");

// console.log("Original Date: " + myDate);

// myDate.setFullYear(2027);

// myDate.setMonth(5);

// myDate.setDate(15);

// console.log("Updated Date: " + myDate);



///////////////////////// task 16 //////////////////
// var month = Number(prompt("Enter month (1-12):"));

// var day = Number(prompt("Enter day (1-31):"));

// var today = new Date();

// var year = today.getFullYear();

// var eventDate = new Date(year, month - 1, day);

// if (
//     month >= 1 &&
//     month <= 12 &&
//     day >= 1 &&
//     day <= 31 &&
//     eventDate.getMonth() === month - 1 &&
//     eventDate.getDate() === day
// ) {

//     var formattedDate =
//         eventDate.getFullYear() + "-" +
//         String(eventDate.getMonth() + 1).padStart(2, "0") + "-" +
//         String(eventDate.getDate()).padStart(2, "0");

//     console.log("Event Date: " + formattedDate);

// } else {

//     console.log("Invalid Date");

// }




///////////////// task 17 /////////////////
// function greetStudent() {

//     console.log("Welcome to JavaScript!");

// }

// greetStudent();




////////////////// task 18 /////////////
// function calculateArea(width, height) {

//     var area = width * height;

//     console.log("Area: " + area);

// }

// calculateArea(10, 5);






///////////////// task 19 //////////////
// function applyDiscount(price, discountPercent) {

//     var discount = price * discountPercent / 100;

//     var finalPrice = price - discount;

//     return finalPrice;

// }

// var result = applyDiscount(1000, 20);

// console.log("Final Price: " + result);











//////////////////// task20 ////////////////
// var studentName = "hadi";

// function showStudent() {

//     var age = 17;

//     console.log("Name: " + studentName);

//     console.log("Age: " + age);

// }

// showStudent();

// console.log(studentName);

// console.log(age); // This causes a ReferenceError








///////////////////////// task 21 ////////////////////
// var day = Number(prompt("Enter day number (1-7):"));

// switch (day) {

//     case 1:
//         console.log("Monday");
//         break;

//     case 2:
//         console.log("Tuesday");
//         break;

//     case 3:
//         console.log("Wednesday");
//         break;

//     case 4:
//         console.log("Thursday");
//         break;

//     case 5:
//         console.log("Friday");
//         break;

//     case 6:
//         console.log("Saturday");
//         break;

//     case 7:
//         console.log("Sunday");
//         break;

// }








/////////////////////// task 21 ///////////////////
// var grade = prompt("Enter your grade (A, B, C):");

// switch (grade.toUpperCase()) {

//     case "A":
//         console.log("Excellent!");
//         break;

//     case "B":
//         console.log("Very Good!");
//         break;

//     case "C":
//         console.log("Good!");
//         break;

//     default:
//         console.log("Invalid Grade!");
// }






////////////////// task 22 ///////////////
// function calculateTotal(m1, m2, m3) {

//     return m1 + m2 + m3;

// }

// function calculatePercentage(total) {

//     return (total / 300) * 100;

// }

// var studentName = prompt("Enter student name:");

// var mark1 = Number(prompt("Enter subject 1 marks:"));

// var mark2 = Number(prompt("Enter subject 2 marks:"));

// var mark3 = Number(prompt("Enter subject 3 marks:"));

// if (
//     [mark1, mark2, mark3].some(mark =>
//         !Number.isFinite(mark) || mark < 0 || mark > 100
//     )
// ) {

//     console.log("Invalid marks! Enter marks between 0 and 100.");

// } else {

//     var total = calculateTotal(mark1, mark2, mark3);

//     var percentage = calculatePercentage(total);

//     var grade;

//     if (percentage >= 80) {
//         grade = "A";
//     } else if (percentage >= 70) {
//         grade = "B";
//     } else if (percentage >= 60) {
//         grade = "C";
//     } else if (percentage >= 50) {
//         grade = "D";
//     } else {
//         grade = "F";
//     }

//     var remark;

//     switch (grade) {

//         case "A":
//             remark = "Excellent";
//             break;

//         case "B":
//             remark = "Very Good";
//             break;

//         case "C":
//             remark = "Good";
//             break;

//         case "D":
//             remark = "Needs Improvement";
//             break;

//         case "F":
//             remark = "Fail";
//             break;

//         default:
//             remark = "Invalid Grade";
//     }

//     console.log("Student Name: " + studentName);

//     console.log("Total Marks: " + total + "/300");

//     console.log("Percentage: " + percentage.toFixed(2) + "%");

//     console.log("Grade: " + grade);

//     console.log("Remark: " + remark);

// }





















































