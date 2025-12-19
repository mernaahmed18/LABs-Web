// let arrStr=["apple","sara","fine","banana"]
// arrStr.sort();

// console.log(arrStr)
// let arr=[10,5,3] //double digit act as one so it will be 10,3,5
// arr.sort((a,b)=>a-b) //compare to correct output asce
// console.log(arr)
// arr.sort((a,b)=>b-a) //compare to correct output desc
// console.log(arr)
// for (let i = 0; i < arr.length; i++) {
// console.log(arr[i]);
    
// }


// arr.forEach(function(element){

//     console.log(element)
// })


// for(var ele of arr){
//        console.log(ele)
// }
// //dom id class 
// let obj1=document.getElementById("id1")
// console.log(obj1)
//  let obj2=document.getElementsByClassName("container")
//  console.log(obj2)
// let obj=document.getElementsByClassName("child")[0]
//  console.log(obj)
//  let obj3=document.getElementsByTagName("h3")[0]//even if it single at all code it will return also as collection
//   console.log(obj3)

  
//   obj1.innerHTML="dom test <a href='#'>test link</a>"
  
//   let obj4=document.querySelector("a:active")
  
  
//  let obj5=document.getElementsByTagName("input")[0]//even if it single at all code it will return also as collection
//  obj5.setAttribute("placeholder","email")
// obj5.setAttribute("value","myEmail")

// var element1=document.createElement("h1")
// var text=document.createTextNode("The end")
// element1.appendChild(text);
// document.body.appendChild(element1)
// var obj6=document.getElementById("btn")
// obj6.addEventListener("click",function(){
//     alert("hello")
// })
//LAB 3 makeup
//accessed by the value

let person={
    name:"Merna",
    age:"25",
    hello:function(){
console.log("hello "+this.name)
    }
}

console.log(person.name)
person.name="Mernato"
console.log(person.name)
person.Major="cs"
console.log(person)
delete person.age
console.log(Object.keys(person))
console.log(Object.values(person))
console.log(Object.entries(person))
let person1={}
Object.assign(person1,person,{job:"engineer"})
console.log(person1)
person.hello()

for(var key in person1){
    console.log(key+" the value is "+ person1[key])
    
}

function Person(name,age,major){
this.name=name;
this.age=age;
this.major=major
}

let p1=new Person("Merna",20,"cs");
console.log(p1.name)
let p2=new Person("Ahmed",3,"CS")
let  arr=new Array(1,12,3);
console.log(Array.prototype)
function Animal(name){this.name=name
}
Animal.prototype.speak=function(){
    console.log(this.name+" makes a sound")

}
console.log(Animal.prototype)
function Dog(name){
 Animal.call(this,name)
}
Dog.prototype=Object.create(Animal.prototype)
let d=new Dog("pupy")
d.speak()
class Animal1{
    constructor(name){
        this.name=name
    }
    speak(){
        console.log(this.name+" makes a sound")
    }
}
class Dog1 extends Animal1{
    constructor(name,type ){

super(name)
this.type=type

    }
    speak(){
        console.log(this.name+" barks")
    }
    getInfo(){
        console.log(this.name+" "+this.type)
    }
}

let d1=new Dog1("pupy","dog type")
d1.getInfo()

//json file


let str=JSON.stringify(person1)

console.log(str)
let obj=JSON.parse(str)
console.log(obj)
