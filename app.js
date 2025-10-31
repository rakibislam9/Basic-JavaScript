var test = 'Hello World'

var num = 10

var status = true;

// print 
console.log(test)

// Data Type chack

console.log(typeof test)

console.log(typeof num)

console.log(typeof status)



// Object create

var obj = {
    name : 'Rakib',
    age : 22

};

console.log(obj.age)


// ParseFloat & ParseInt 

var num ="12.5";
var num1 = 15;


var result = parseFloat(num) + num1;

var result = parseInt(num) + num1;

console.log(result)


//  if else statment

var result = 32;


if (result < 0){
    console.log("Sorry")
}
else if (result >= 33 && result < 59){
    console.log("Your Great is: B")
}
else if (result >= 60 && result < 69){
    console.log("Your Great is: A-")
}
else if (result >= 70 && result < 89){
    console.log("Your Great is: A")
}
else if (result >= 80 && result < 100){
    console.log("Your Great is: A+")
}
else{
    console.log("Felile")
}



// //  Array


var array = [10,19.13,42,34,24,24]

console.log(array.length)

array.push(25)

console.log(array)

array.pop()

console.log(array)


array.unshift("rakib")

console.log(array)

array.shift()

console.log("array.length")

console.log(array)

// // For loop

var array = [10,19,13,42,34,24,24];
var sum = 0;

for(i=0; i<array.length; i++){
    sum = array[i] + sum;
}

console.log(sum);


// funtion define


function Sum(num, num1){
    var result = num + num1;
    console.log(result)
}


Sum(20,30)