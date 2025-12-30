/// SECTION 1


//Q:1.Write a function checkEvenOdd

function checkEvenOdd(number) {
    if (number % 2 === 0) {
        console.log("Even");
    } else {
        console.log("Odd");
    }
}

checkEvenOdd(11); 
checkEvenOdd(7);  
checkEvenOdd(70);  

//Q:2.Create a function checkAge


function checkAge(age) {
    if (age >= 18) {
        console.log("Eligible to vote");
    } else {
        console.log("Not Eligible");
    }
}


checkAge(20); 
checkAge(15); 

//Q:3. Write a function findGreater(a,b)


function findGreater(a, b) {
    if (a > b) {
        console.log(a + " is greater");
    } else if (b > a) {
        console.log(b + " is greater");
    } else {
        console.log("Both numbers are equal");
    }
}


findGreater(10, 5);   
findGreater(3, 7);    
findGreater(4, 4);    


//Q:4.Create a function checkPassFail(marks)

function checkPassFail(marks) {
    if (marks >= 40) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
}


checkPassFail(75); 
checkPassFail(30); 


//Q:5.Write a function checkTemperature (temp)


function checkTemperature(temp) {
    if (temp < 0) {
        console.log("Freezing Cold");
    } else if (temp >= 0 && temp < 20) {
        console.log("Cold");
    } else if (temp >= 20 && temp < 30) {
        console.log("Warm");
    } else {
        console.log("Hot");
    }
}


checkTemperature(-5);  
checkTemperature(10);  
checkTemperature(25); 
checkTemperature(35);  



/// SECTION 2

//Q:6.write a function printNumbers(n)


function printNumbers(n) {
    for (let i = 1; i <= n; i++) {
        console.log(i);
    }
}


printNumbers(10); 

//Q:7.Create a function printTable(num) 


function printTable(num) {
    for (let i = 1; i <= 10; i++) {
        console.log(num + " x " + i + " = " + (num * i));
    }
}


printTable(5);


//Q:8.Write a function sumOfNumbers(n)

 
function sumOfNumbers(n) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
        sum += i;
    }
    return sum;
}


console.log(sumOfNumbers(5));  
console.log(sumOfNumbers(10)); 

//Q:9.Create a function countDown(n)

function countDown(n) {
    for (let i = n; i >= 1; i--) {
        console.log(i);
    }
}

countDown(5);


//Q:10.Write a function PrintEvenNumber()


function PrintEvenNumber() {
    for (let i = 1; i <= 100; i++) {
        if (i % 2 === 0) {
            console.log(i);
        }
    } 
}


PrintEvenNumber();

//Q:11.Write a function countEvenOdd(n)

function countEvenOdd(n) {
    let evenCount = 0;
    let oddCount = 0;

    for (let i = 1; i <= n; i++) {
        if (i % 2 === 0) {
            evenCount++;
        } else {
            oddCount++;
        }
    }

    console.log("Even numbers: " + evenCount);
    console.log("Odd numbers: " + oddCount);
}

     
countEvenOdd(122 );    

     

// map question 


const users = [
  { id: 1, name: "ABC", age: 12, city: "Nagpur" },
  { id: 2, name: "Def", age: 18, city: "Mumbai" },
  { id: 3, name: "Ghi", age: 21, city: "Delhi" }
];

const userNames = users.map(user => user.name);
console.log("User Names:", userNames);

const userAges = users.map(user => user.age);
console.log("User Ages:", userAges);

const idAndName = users.map(user => ({ id: user.id, name: user.name }));
console.log("ID and Name:", idAndName);

const upperNames = users.map(user => user.name.toUpperCase());
console.log("Uppercase Names:", upperNames);

const agePlusFive = users.map(user => ({ user, age: user.age + 5 }));
console.log("Age + 5:", agePlusFive);

const withIsAdult = users.map(user => ({ user, isAdult: user.age >= 18 }));
console.log("With isAdult:", withIsAdult);

const nameWithAge = users.map(user => `${user.name} (${user.age})`);
console.log("Name with Age:", nameWithAge);

const withCanVote = users.map(user => ({ user, canVote: user.age >= 18 }));
console.log("With canVote:", withCanVote);

const cityNames = users.map(user => user.city);
console.log("City Names:", cityNames);

const renameName = users.map(user => ({ user, fullName: user.name }));
console.log("Rename Name:", renameName);

const withoutCity = users.map(({ city, ...rest }) => rest);
console.log("Without City:", withoutCity);

const idAndUserName = users.map(user => ({ userId: user.id, userName: user.name }));
console.log("ID and UserName:", idAndUserName);

const anyCanVote = users.some(user => user.age >= 18);
console.log("Is there any person who can vote?", anyCanVote);
