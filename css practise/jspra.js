

var x=10;
let name="ahmed";
let age  =30;
document.writeln(name +age)
console.log("5"-"ahmed" );
document.writeln("my name is "+name+"my age is "+age);
document.writeln(`my name is ${name} and my age is ${age}`)

let map=new Map();
map.set("name","mer")
let set=new Set();
set.add(2);set.add(2);
let names=["Ahmed","mahmoud","mah","mer"]
document.writeln(names)
//push and pop from the end
//shift and unshift from start
//splice  remove from specific position and add (start index,n of ele,add,add,.....)
names.splice(0,1)
names.splice(1,1)
names.splice(1,2)
names.splice(0,1 ,'gamal',"mona")
names.splice(0,0 ,'gamal',"mona")
names.splice(1,0 ,'gamal')
//slice take part from array (start,end not included)
names.slice(0,3)
names.slice(-2)
names.slice(-3,-1)
//indexof(value) or(value,start index to search) 
//last index of (value) or(value,start index to search) 
//includes  (value) or(value,start index to search)  reterun true or false
names.reverse()
names.sort()

let myArray = [10, 20, 33,10,15,18,10];
let myarray=new Array(1,2,3);
console.log(myArray[0]);
myArray[0]=15;
console.log(myArray);
console.log("length of array" +myArray.length);
myArray[myArray.length]=60;
console.log(myArray);
myArray.push(12,13);
console.log(myArray);
myArray.pop();
console.log(myArray);
myArray.unshift(14)
console.log(myArray);
myArray.shift();
console.log(myArray);
console.log(myArray.indexOf(10,1));
console.log(myArray.lastIndexOf(10));
console.log("sperator ")
let arr1=["ahmed ","mohamed"];
let str=arr1.join(" 8 ")
console.log(str);
let arr2=["jemy","mo3az","merna"]
for (let i = 0; i < arr2.length; i++)
{ console.log(arr2[i]);
}
arr2.forEach((element)=>{
    console.log(element);});
for(let ele of arr2){
     console.log(ele);
}
let nnewarra=arr1.concat(arr2);
console.log(nnewarra);
//covert from array to string join
// let maparr = [1, 2, 3];
// let newarrY=maparr.map(function(element){//create new array with elemnets
//     return element*2;
// });
// console.log(newarrY);

let maparr = [1, 2, 3,4,5];
let newarr=maparr.filter(
    function(element){
        return element%2==0;
    }
)
console.log(newarr)
let myAray = [1, 2, 3, 4];
let sum=myAray.reduce(
    function (acc,curre){
        return acc+curre;
    }
)
console.log(sum);


function sqr(num){
    return num*num;
}
sqr(10);
function greer(name){
    console.log(`hello  ${name}`)
}
greer("ahn");
function changeValue(x) {
x = 10; // This change does not affect the original value
console.log(x)
}
let num = 5;
changeValue(num);
console.log(num); 
(function(){
    console.log("This is an immediately invoked function expression (IIFE)")
})();
const factorial=function fac(n){
    return (n<2)?1:n*
    fac(n-1)
}
console.log(factorial(3))
// var myP=document.createElement("div");
// var text=document.createTextNode("hhhhhh");
// myP.appendChild(text);
// var h=document.getElementById("mydiv");
// h.appendChild(myP);
var d=document.getElementById("mydiv")
d.innerHTML="<b>newtext</b>";
d.textContent="<b>newtext</b>";
function click(){
  d.style.color="red";
}
function ck(){
  d.style.color="green";
}
document.querySelector("button").onclick=click;
d.onclick=ck;