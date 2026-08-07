console.clear();

console.log("================================");
console.log("TASK 1 : Student Registration");
console.log("================================");

let student={
    name:"Himavanth",
    age:20,
    department:"CSE",
    courseFee:35000
};

console.log(student);

if(student.age>=18){
    console.log("Eligible");
}
else{
    console.log("Not Eligible");
}



console.log("\n================================");
console.log("TASK 2 : Employee Salary");
console.log("================================");

function salary(basic,bonus,deduction){

    return basic+bonus-deduction;

}

console.log("Total Salary :",salary(25000,5000,2000));



console.log("\n================================");
console.log("TASK 3 : Shopping Cart");
console.log("================================");

let cart=[
"Laptop",
"Mouse",
"Keyboard",
"Headphone"
];

cart.push("Speaker");

cart.pop();

console.log(cart);

console.log("Total Products :",cart.length);

console.log("First :",cart[0]);

console.log("Last :",cart[cart.length-1]);



console.log("\n================================");
console.log("TASK 4 : Login Validation");
console.log("================================");

let storedUser="admin";
let storedPass="12345";

let enteredUser="admin";
let enteredPass="12345";

if(storedUser===enteredUser && storedPass===enteredPass){

    console.log("Login Success");

}
else{

    console.log("Invalid Username or Password");

}



console.log("\n================================");
console.log("TASK 5 : Movie Ticket");
console.log("================================");

let age=22;

let result=age>=18?"Eligible":"Not Eligible";

console.log(result);



console.log("\n================================");
console.log("TASK 6 : Employee Search");
console.log("================================");

let employees=[
{name:"Arun",salary:25000},
{name:"Kavin",salary:40000},
{name:"Ravi",salary:55000}
];

let emp=employees.find(e=>e.name==="Kavin");

console.log(emp);



console.log("\n================================");
console.log("TASK 7 : Product Filter");
console.log("================================");

let products=[
{name:"Mouse",price:300},
{name:"Keyboard",price:700},
{name:"Pen",price:50},
{name:"Speaker",price:1200},
{name:"Book",price:200}
];

let filtered=products.filter(p=>p.price<500);

console.log(filtered);



console.log("\n================================");
console.log("TASK 8 : Student Marks");
console.log("================================");

let marks=[45,56,67,89];

let newMarks=marks.map(mark=>mark+5);

console.log(newMarks);



console.log("\n================================");
console.log("TASK 9 : Attendance Checker");
console.log("================================");

let scores=[90,85,70,65];

console.log(scores.every(score=>score>50));



console.log("\n================================");
console.log("TASK 10 : OTP Generator");
console.log("================================");

let otp=Math.floor(100000+Math.random()*900000);

console.log("OTP :",otp);



console.log("\n================================");
console.log("TASK 11 : Password Strength");
console.log("================================");

let password="Abc@1234";

let strong=password.length>=8 &&
/[0-9]/.test(password) &&
/[A-Z]/.test(password) &&
/[^A-Za-z0-9]/.test(password);

console.log(strong?"Strong Password":"Weak Password");



console.log("\n================================");
console.log("TASK 12 : Product Search");
console.log("================================");

let items=[
"Laptop",
"Mobile",
"Watch",
"Camera"
];

console.log(items.includes("Mobile")?"Available":"Not Available");



console.log("\n================================");
console.log("TASK 13 : Digital Clock");
console.log("================================");

setInterval(()=>{

let now=new Date();

let time=now.toLocaleTimeString();

console.log("Clock :",time);

},1000);



console.log("\n================================");
console.log("TASK 14 : Countdown");
console.log("================================");

let count=10;

let timer=setInterval(()=>{

console.log(count);

count--;

if(count<0){

clearInterval(timer);

}

},1000);



console.log("\n================================");
console.log("TASK 15 : Fake API");
console.log("================================");

fetch("https://fakestoreapi.com/products")

.then(response=>response.json())

.then(data=>{

console.log("Products");

data.forEach(product=>{

console.log(product.title);

console.log(product.price);

console.log(product.image);

console.log("----------------");

});

});



console.log("\n================================");
console.log("TASK 16 : Employee Dashboard");
console.log("================================");

let staff=[
{name:"A",salary:25000},
{name:"B",salary:30000},
{name:"C",salary:45000}
];

let total=staff.reduce((sum,e)=>sum+e.salary,0);

let avg=total/staff.length;

let high=Math.max(...staff.map(e=>e.salary));

console.log("Total :",total);

console.log("Average :",avg);

console.log("Highest :",high);



console.log("\n================================");
console.log("TASK 17 : Food Order");
console.log("================================");

let food=[
"Pizza",
"Burger",
"Shawarma",
"Fries"
];

food.push("Coke");

food.splice(1,1);

console.log(food);

console.log("Total Items :",food.length);

let bill=food.length*150;

console.log("Bill :",bill);



console.log("\n================================");
console.log("TASK 18 : Bank Account");
console.log("================================");

let account={

holder:"Rahul",

balance:5000,

deposit(amount){

this.balance+=amount;

},

withdraw(amount){

this.balance-=amount;

},

checkBalance(){

console.log("Balance :",this.balance);

}

};

account.deposit(2000);

account.withdraw(1000);

account.checkBalance();



console.log("\n================================");
console.log("TASK 19 : To Do List");
console.log("================================");

let todo=[];

function addTask(task){

todo.push(task);

}

function deleteTask(index){

todo.splice(index,1);

}

function updateTask(index,newTask){

todo[index]=newTask;

}

function showTasks(){

console.log(todo);

}

addTask("Study");

addTask("Practice JS");

showTasks();

updateTask(0,"Study JavaScript");

showTasks();

deleteTask(1);

showTasks();



console.log("\n================================");
console.log("TASK 20 : Mini E-Commerce");
console.log("================================");

let inventory=[];

function addProduct(name,price,category,stock){

inventory.push({

name,

price,

category,

stock

});

}

addProduct("Laptop",50000,"Electronics",5);

addProduct("Mouse",500,"Electronics",20);

addProduct("Shirt",1200,"Fashion",10);

console.log(inventory);

function searchProduct(name){

return inventory.find(p=>p.name===name);

}

console.log(searchProduct("Laptop"));

function filterCategory(category){

return inventory.filter(p=>p.category===category);

}

console.log(filterCategory("Electronics"));

let totalStock=inventory.reduce((sum,p)=>sum+p.stock,0);

console.log("Total Stock :",totalStock);

let inventoryValue=inventory.reduce((sum,p)=>sum+p.price*p.stock,0);

console.log("Inventory Value :",inventoryValue);