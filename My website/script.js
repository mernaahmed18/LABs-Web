function welcome() {
  console.groupCollapsed("welcome")
 }
welcome();
function add(n1=4,n2=5) {
  var result= n1+n2
  return result
}
console.log(add(2,5))
var y=function (){
    console.log("hi")
}
y();
function callanother(fn){
console.log("call another func")
fn()
}
callanother(function(){
    console.log("call another func")
})
