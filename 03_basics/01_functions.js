function sayMyName(){
    console.log("H");
    console.log("I");
    console.log("T");
    console.log("E");
    console.log("S");
    console.log("H");
}

// sayMyName()

// function addTwoNumbers(number1, number2){

//     console.log(number1 + number2);
// }

function addTwoNumbers(number1, number2){

    // let result = number1 + number2
    // return result
    return number1 + number2
}

const result = addTwoNumbers(3, 5)

// console.log("Result: ", result);


function loginUserMessage(username = "sam"){
    if(!username){
        console.log("PLease enter a username");
        return
    }
    return `${username} just logged in`
}

// console.log(loginUserMessage("hitesh"))
// console.log(loginUserMessage("hitesh"))

function calcuatecartprice(...num1){
    return num1
}
console.log(calcuatecartprice(200,300,500))
const user = {
    username : "sanvikaran",
    pass: 123,
    birthdate : "12 April 2007"
}

function handleobject(user) {
    console.log(`my username is ${user.username} and my pass is ${user.pass} and my birthdate is ${user.birthdate}`);
    
}
handleobject(user);

const myarray = [200,400,600]

function returnSecondvalue(getarray){
    return getarray[1]

}

console.log(returnSecondvalue(myarray));
