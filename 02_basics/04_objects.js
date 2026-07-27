// constructor
const tinder = new Object()
tinder.id = "kartik"
tinder.isloggedin= true
console.log(tinder);

//
class data  {
    constructor(rollno,age)  {
        this.rollno = rollno;
        this.age = age;
    }
}
const p1 = new data(45,20)
console.log(p1.rollno);

//object inside object

const info = {
    email : "kartikrohra2006@gmail.com",
    fullname : {
        first : "kartik",
        second : "rajesh",
        third : "rohra"
    }
}
console.log(info.fullname.first);
  
//add of 2 objects
const obj1 = {1 : "a", 2 : "b", 3 : "c"}
const obj2 = {4 : "d", 5 : "e", 6  : "f"}
//const obj3 = Object.assign(obj1,obj2);
//console.log(obj3);
 // we can even use spread operator 
 const obj3 = {...obj1,...obj2}
 console.log(obj3);

 //when values come from database
 const dataset =[
{
    id : "12a4",
    No : 1
}
//
 ]
 
 ////////////////////////destructure/////////////////
 const course = {
    coursename : "js-hindi",
    cost : 999,
    courseinstructor : "kartik"
}
// the normal way of printing is
console.log(course.courseinstructor)
// instead of writing course. again and again 
const {courseinstructor} = course
// now u can directly use key
console.log(courseinstructor);

// json api syntax
{

}


