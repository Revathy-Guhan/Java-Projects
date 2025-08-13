// function add (a,b){
//     return a+b
// }

// console.log(add(3,6))

// const add =(a,b)=>{
//     return a+b
// }

// console.log(add(9,1))

// const a = [9,12,6,11,0,5,3]
// // a.push(7)
// a.pop()
// console.log(a)
// a.unshift(0)
// a.shift()
// console.log(a)

// a.splice(1,3,45,55,65)
// console.log(a)

// a.reverse()
// console.log(a)
// a.sort((c,b)=>b-c)
// console.log(a)

// a.fill(55,1,a.length)
// console.log(a)


// const a = "Hi Javascript"
// let ans = ""

// for(let i=a.length-1;i>=0;i--){
//     ans+=a[i]
// }
// console.log(ans)
// // iH tpircsavaJ
// // console.log(a.split("").reverse().join("").split(" ").reverse().join(" "))

// const a = [1,2,3,4,5]//[2,4,6,8,10]
// const ans = a.map((num)=> num*2)
// // map will always return as a array
// //forEach will not return array
// console.log(ans)
// console.log(a)

// a.map((num)=>console.log(num))

// const a = [1,2,3,4,5,6,7,8]
// const ans = a.filter((e)=>e%2!==0)
// console.log(ans)

// const a = [1,2,3,4,5,6]
// const ans = a.slice(2,4)
// console.log(ans)

// ... {rest,spread}
// const a = [1,2,3,4,5]
// const b = [6,7,8,9,10]
// // const ans = a.concat(b)
// // console.log(ans)

// const ans = [...a,...b]
// console.log(ans)
// let obj ={
//     a:1,
//     b:2,
//     c:3,
//     d:4
// }
// function add (obj){
//     console.log(obj.a+obj.b+obj.c+obj.d)
// }

// add({...obj})

// const a = [1,2,3,4,[5,6],[9,8,[89,78,[98,99]]]]

// console.log(a.flat(3))

// const a = [12,212,32,4,52,62,72]
// const b =[62,72,32]

// const ans = a.filter((op1)=>{
//     return b.some((op2)=>op2===op1)
// })

// console.log(ans)

// // a.includes(5)
// console.log(a)
// console.log(
//     a.find((e)=>e%2===0)
// )


// const a = [1,2,3,4,5,6,7,8] //

// const ans = a.map((e)=>e)
// const ans2 = a.forEach((e)=>console.log(e*2))
// console.log(ans,ans2)

// const ans = a.reduce((pre,curr)=>pre+curr,0)
// //0+1= 1 1+2=3 3+4 7+5 +
// console.log(ans)

// const a = [1,2,3,[4,5],6]
// const ans = a.flatMap((e)=>e)
// console.log(ans)

//for loop 
// for ,for in,/for of, foreach

// let n = 5
// let i=1

// while(i<=n){
//     console.log(i)
//     i++
// }
// for(let index in a){
//     console.log(a[index])
// }

// for(let value of a){
//     console.log(value)
// }
// //i=0;0<5; 0,1,1<5 ,1
// for(let i=0;i<=a.length;i++){
//     console.log(a[i])//a[0]a[1]a[a[32]
// }

// console.log("hello")
// setTimeout(()=>{
//     console.log("Hi")
// })
// console.log("byee")
// console.log("hi")
// setInterval(()=>{
//     console.log("Interval")
// },2000)
// console.log("byee")

//oops

// class ---> blueprint 
// object --> real world entities
//Encapsulation --->  protected --> private/public
// abstraction ---> hidding the backend process.
// inheritence ---> realtionship between parent and child
// polymorphisum ---> overridding and overloading



// class Car{
//     constructor(){
//         console.log("iam Constructor")   
//     }

//     brake(){
//         console.log("reduce the speed")
//     }
//     acclerator(){
//         console.log("increase the speed")
//     }
// }

// class NewCar extends Car{
//     constructor(){
//         super()
//         console.log("iam child Constructor")   
//     }

//     horn(){
//         console.log("Rise the sound")
//     }
//     turnRight(){
//         console.log("turning right side")
//     }
//     brake(){
//         console.log("reduce the speed -child")
//     }
//     acclerator(){
//         console.log("increase the speed -child")
//     }
// }


// //object 
// const bmw = new NewCar()

// bmw.horn()
// bmw.brake()


// const person = {
//   firstName : "John",
//   lastName : "Doe",
//   age : 50,
//   eyeColor : "blue"
// };

// console.log(Object.values(person)?.join(" "))

// const fruits = [["apples", 300],["pears", 900],["bananas", 500]];

// console.log(Object.fromEntries(fruits).pears)

// const person1 = {
//   firstName : "John",
//   lastName : "Doe",
//   age : 50,
//   eyeColor : "blue"
// };

// let text = Object.entries(person1);
// console.log(text)

// // Create Target Object
// const person3 = {
//   firstName: "John",
//   lastName: "Doe",
//   age: 50,
//   eyeColor: "blue"
// };

// // // Create Source Object
// const person4 = {firstName: "Anne",lastName: "Smith"};

// // // Assign Source to Target
// console.log(Object.assign(person3, person4))

// const fruits = [
//   {name:"apples", quantity:300},
//   {name:"bananas", quantity:500},
//   {name:"oranges", quantity:200},
//   {name:"kiwi", quantity:150}
// ];

// const ans = fruits.map(({ name, quantity }) => console.log(name, quantity));






window.onload = function () {
    var parent = document.getElementById('main')
    parent.innerText="Hi from Javscript"
    var imgElement = document.createElement('img')
    imgElement.src ="./Screenshot 2025-07-19 151159.png"
    imgElement.style.width="20px"
    imgElement.style.height="20px"
    parent.appendChild(imgElement)
};





