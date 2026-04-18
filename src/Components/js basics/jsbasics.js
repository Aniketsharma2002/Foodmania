// console is used for printing 

// console.log("namaste jadav ji kaisan ba bhaiysiyan?? 1234");
// let a= 5;
// console.log(a);

// if else case

// let b=7;
// if (b>8){
// console.log("it is 5");
// }
// else{
//     console.log("it is not")
// }

// let has local range or scope and var has global range or scope
// literals = value

//  accepts dynamic typing
// let lastname= 23;
// console.log(lastname);

// lastname= sharma;
// console.log(lastname);

// increament & decreament

// let x=10;
// console.log(++x); // pre-increament, first increament the value then print,in decreament first print then add

// conditional operator

// let age=27;
// let status= (age>=18)? 'i can vote':'i can not vote';
// console.log(status);



// creating object
// let rectangle={
//     length:1,
//     breadth:2,

//     draw: function(){
//         console.log("this is draw for rectangle")
//     }
// };


// functions are also objects
// creating object through (uses camelCase)
//  1. function factory 

// function createObject(len, bre){
//     return rectangle={
//         length:len,
//         breadth:bre,
    
//         draw() {
//             console.log("this is drawing for rectangle")
//         }
//     };
// } 
//     let object1= createObject(4,5);
//     let object2= createObject(6,7);
//     let object3= createObject(8,9);

    // 2. constructor function (use Pascal Notation)
    // we can use any of the function to create object.

    // function Aniket() {
    //     this.length=4;
    //       // this here talks about current object.  
    //     this.breadth=5;

    //     this.draw=function() {
    //         console.log("this is drawing")
    //     }
    // }
    //   let object= new Aniket();
    //   // new is here for empty object.

    // //   for adding and removing in objects
    //   object.color= "yellow"
    //   console.log(object);
    //   delete object.color;
    //   console.log(object);

    // primitives(copied by their value)
    // let a=10;
    // let b=a;
    // a++;
    // console.log(a);
    // console.log(b);

    // references ( copied by their address/value , object based)
    // let a={value:10};
    // let b=a;
    // a.value++;
    // console.log(a.value);
    // console.log(b.value);

// let a=10;
//  function inc(a){
//   a++;
//  }
//  inc();
//  console.log(a);


// reference by pass concept
//  let a={value:10};
//  function inc(a){
//   a.value++;
//  }
//  inc(a);
//  console.log(a.value);

// for-in loop
// let rectangle={
//   length:2,
//   breadth:4,
// }
// for(let key in rectangle){
//   // keys are reflected through key variable 
//   // values are reflected through rectangle[key] variable
//   console.log((key), rectangle[key]);
// }

// for checking 
// if("color" in rectangle){
//   console.log("present")
// }
// else{
//   console.log("absent")
// }

// for-of loop
// let rectangle={
//   length:2, 
//   breadth:4,
// }
// for(let key of Object.entries(rectangle)){
// // through object.keys keys variable would be printed 
// // thrugh object.entries keys value would be printed
//   console.log(key);
// };

// object clonning #1 iteration method
// let src={
//   a:10,
//   b:20,
//   c:30
// };
// let dest={};
//  for(let key in src){
//   dest[key]=src[key];
//  }
//  console.log(dest);
//  src.a++;
//  console.log(dest);

//  #2
// let src={
//   a:10,
//   b:20,
//   c:30
// };
// let dest= Object.assign({}, src);
// console.log(dest);
// src.a++;
// console.log(dest);

// #3

// let src={
//   a:101,
//   b:202,
//   c:303
// };
// let dest= {...src};
// console.log(dest);

// src.a++;
// console.log(dest);

// MATH OBJECT- IT IS AN IN-BUILT OBJECT
// EX:- Math.random(), Math.min(),Math.max() 

// strings
// let lastname= 'aniket'; // it is string 
// let firstname=new String('aniket');  //it is string object

// let message= ("this is the message");
// let words= message.split(' ');
// console.log(words);

// using ` sign we can print anything same to same called template literal.

// let letter = `hello jadav ji,

// kasian ba tohar bhaiysiyan ....

// regards 
// Sharma ji`
// console.log(letter);

// also we use /n,/b,/',/" etc for different purposes

// Date and Time

// let date= new Date();
// console.log(date);

// let date2= new Date(1998, 5,13,7 );
// console.log(date2);
// date2.setFullYear(1920);
// console.log(date2);  

// getter -when we fetch the value like give me day
// setter -when we  set or give the value

// // arrays (for adding arrays)
// let arrays= [2,4,6,8,10,12];
// arrays.push(14); // to add at last 
// console.log(arrays); 


// to begin


// arrays.unshift(0);
// console.log(arrays.unshift(0));
// // // for middle
// arrays.splice(2,0,'a','b','c');
// console.log(arrays);
// // for searching 
// // console.log(arrays.indexOf(6));
// // to check whether number exist or not
// console.log(arrays.includes(10));

// let courses=[
// {no:1, naam:'aniket'},
// {no:2, naam:'rishav'}
// ];
// console.log(courses);

// let course =courses.find(function(course){  
//     return course.naam === "rishav";
    //  called callback() or predicate()
    // this can be also written in arrow function
// })
// console.log(course);
// in arrow function
// let course = courses.find (course =>  course.name==="love");

// removing elements
// // from end
// let x=[1,2,3,4,5];
// x.pop();
// console.log(x);
// from beginning
// x.shift();
// console.log(x);   
// from middle
// x.splice(3,1);
// console.log(x);

// Removing arrays 
//  let numbers= [1,2,3,4,5];
//  numbers2= numbers;
// //  here it is refering and copying to the address coz it is object
//  numbers=[];
// ;
//  console.log(numbers);
// //  but if we do
// console.log(numbers2);

// // so, the best way to remove the elements are as follows:-
// // 1.
// numbers.length=0;
// console.log(numbers);
// 2.
// numbers.splice(0,numbers.length);
// console.log(numbers);

// combining and slicing arrays

//  1. combine through concat method
// for primitives
//  let first =[1,2,3];
//  let second =[4,5,6];
//  let combine = first.concat(second);
//  console.log(combine);

// for objects
//  first =[ { no:1, naam:'Ani'}],
//   second=  [{ no:2, naam:'aka'}]
// let combine=first.concat(second);
// console.log(combine);
   

// // 2. slice through slice method(first pararmenter included and last excluded) 
// // slice returns the selected elemnts 
// marks =[10,20,30,40,50,60,70,80,90];
// let sliced =marks.slice(2,6);
// console.log(sliced);
// let sliced1 =marks.slice(2);
// // will print from index 2 to last index
// console.log(sliced1);
// if we not give any index then prints all numbers


// spread operator(for combining and copying value)
// // to combine
//  let first =[1,2,3];
//  let second =[4,5,6];
//  let combine = [...first,'a',false,...second,'b',true];
//  console.log(combine);

// // to copy 
// let another=[...combine];
// console.log(another);

// for iterating an array (uses for-of loop)
// let arr =[10,20,30,40,50,60];
// console.log(arr);
// for(let ani of arr){
//     console.log(ani);
// }

// for each loop
// arr.forEach(function(numbers){
//     console.log(numbers);
// });

// for arrow function
// arr.forEach(numbers=>console.log(numbers));

// joining arrays 
// let num=[1,2,3];
// const join= num.join(',');
//  joining with this , gap
// console.log(join);

// to split
// let message= "this is a nice movie";
// let msg= message.split(' ');
// console.log(msg);

// let assg=msg.join('_');
// console.log(assg);

// sorting arrays(by default ascending order)
// it converts it into strings

// let numbers=[9,888,5,1,5];
// numbers.sort();
// console.log(numbers);
// // to reverse
// numbers.reverse();
// console.log(numbers);

// Filtering arrays
// let numbers=[1,2,-1,-2,-3];
// let filtered= numbers.filter(function(value){
//     return value>=0;
// });
// console.log(filtered);

// // IN ARROWS FUNCTION
// let filtered= numbers.filter(value=> value>=0);
// console.log(filtered);

// //   MAPPING ARRAYS (map each element of arrays with something else)
// let numbers=[7,8,9,10];
// console.log(numbers);
// let items=numbers.map(function(value){
//     return 'student_no'+ value;
// });
// console.log(items);

// mapping with objects

// let numbers=[1,2,-1,-2];
// let filtered= numbers.filter(value=>value>=0);
// console.log(filtered);

// let items= filtered.map(function(num){
//     return {value:num};
// })  
// console.log(items);



// FUNCTIONS

// (a block of code that fulfills a specific task)
// function declaration
// function run(){
//     console.log(" running");
// }
// // now do function call or invoke
//  run();
// hositing is the process of moving function decalartion to the top of file with the help of js engine so that we can put run() at the top as well.

// function assignment (named)

// let stand = function walk(){
//     console.log("walking")
// }
// stand();

// // anonymous function assignment(no name)
// let stand1 = function (){
//     console.log("anonymous")
// }
// stand1();
// // in this case hoisting is not possible
// // equating then calling getting the same result(for named)
// let jump=  stand;
// jump();

// case
// function sum(a,b){
//     return(a+b);
// }
// console.log(sum(2,3));
// console.log(sum(2)); 
// console.log(sum());
// console.log(sum(2,3,5,6,7,8));

// arguments (special object)
// function sum(a,b){
//     console.log(arguments);
//     return(a+b);
// }
// // arguments input
// sum(1,2,3,4,5,6);

// we can do sum for any given argument irrespective to the passed parameter
// function sum(a,b){
//     let total=0;
//     for(let value of arguments)
//     total=total+value ;
//     return total;
// }

// arguments input
// let ans=sum(1,2,3,4,5,6);
// console.log(ans);

// Rest operator (prototype array)
// function ani(...args) {
//     // also (num1,num2, ...args) can be written, will print from 3 then. called rest parameter
//     console.log(args);
// }
// ani(1,2,3,4,5,6);


// Default parameter
// function interest(p,r=6,y=9){
//     return p*r*y/100;
// }
// // if this value is given then fine, otherwise it will take default value as the above passed parameters.
// console.log(interest(1000,5,5));


// getter and setter




























































































