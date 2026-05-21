// let result = prompt("please enter your number")

// if(result >= 80 && result <= 100){
//     document.write("your result is A+")
// }
// else if(result >= 70 && result <= 79){
//     document.write("your result is A")
// }
// else if(result >= 60 && result <= 69){
//     document.write("your result is B")
// }
// else if(result >= 50 && result <= 59){
//     document.write("your result is C")
// }
// else if(result >= 40 && result <= 49){
//     document.write("your result is Fail")
// }
// function sayhello(a,b){
//     return a+b
// }
// console.log (sayhello(10,20))
// let myarr = [10, 20, 30]

// console.log(myarr);
// const car = {
//   type: "Fiat",
//   model: "500",
//   color: "white"
// };
// console.log(car.type);
// const person = {
//   firstName: "John",
//   lastName : "Doe",
//   age      : 50,
//   fullName : function() {
//     return this.firstName + " " + this.lastName;
//   }
// };
// console.log(person.firstName);
// console.log(person.lastName);
// console.log(person.fullName());

// for (let sum = 1; sum <=100; sum++ )
//   {for (let i = 1; i <=10; i++ )
//    {
//   console.log(sum + "X" + i + "=" + sum* i );
// }

//   }
// Change 100 to 10 to match the image scale
// document.write("<pre>"); 
// for (let i = 1; i <= 10; i++) { 
//     let row = ""; // Create a container for the horizontal line

//     for (let sum = 1; sum <= 10; sum++) {
//         // We build the string here instead of logging it immediately
//         // \t adds a "Tab" space to keep columns aligned
//         row += sum + "x" + i + "=" + (sum * i) + "\t"; 
//     }

//     // Now we print the entire horizontal row at once
//     document.write(row + "\n"); 
// }
// document.write("</pre>"); 
// function add() {
//     let number1 = document.getElementById("num1").value;
//     let number2 = document.getElementById("num2").value;

//     let sum = Number(number1) + Number(number2);

//     document.getElementById("result").textContent = "Result: " + sum;
// }
function addNumber(value) {
    document.getElementById("display").value += value;
}

function calculate() {
    let result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
}

function clearDisplay() {
    document.getElementById("display").value = "";
}
