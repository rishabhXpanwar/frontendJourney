// tho bhai hum start kr rhe react 
 //tho react ek javascript library hai jiska use hum user interface banane ke liye krte hai
 //jsx ek syntax extension hai javascript ka jiska use hum react me krte hai
 //jsx me hum html jesa code likh skte hai javascript ke andar
 //mtlb jsx me hum html aur javascript dono ka use kr skte hai
 //jsx file ko convert krne ke liye hum babel ka use krte hai
 //babel ek javascript compiler hai jiska use hum jsx code ko javascript me convert krne ke liye krte hai
 // react me hum components ka use krte hai
 //component ek function ya class hota hai jiska use hum user interface ke alag alag part ko define krne ke liye krte hai

 // react me sara kam components ke through hota hai
 //component ko hum do tarike se define kr skte hai
    //1. Function component
    //2. Class component
// vite : ek build tool hai jiska use hum react application ko build krne ke liye krte hai
//vite ka use krne ke liye hume pehle vite install krna hota hai
// vite in detail : https://vitejs.dev/guide/
// vite : kya krta hai ke kuch files or components jo react application
// ko chaiye unhe import krta hai
// mtlb ek environment create krta hai jisme humara react application run hota hai
// npm create vite@latest

// ->src->app.jsx

// ye main folder hai jha sara react ka kaam hota hai
// vaise tho react me har ek kam ke liye ek alag component bnate hai or fir use app.jsx me import kr ke use kr lete hai

// // import './app.css' 
// simple synatx to import any other file 

// har ek file me uski css top pr aise he import kr skte hai

// now lets create a simple react component
 //title 
 // ab title ko create kr liya or export default kr diya
 // ise bolte hai creating a component
 // ab is component ko app.jsx me import krna hoga
 // fir use vha execute/ render krna hoga
 // render krne ke liye 2 options : 
    // 1. <Title/>
    //2. <Title></Title>
 // dono same kaam krte hai
 // ab app.jsx me title component render ho jayega
 // bhai ab vite ke latest version me <> </> fragment ka use krna jaruri ho gya hai
 // return sirf ek element ko hi return kr skta hai
 // mtlb : 
 // return (
 //     <>
 //   <Title/>
 //     ...
  //     ...
   //     ...
 //     </>
 //         );
 // 
 // now go to app.jsx

 // react ke code likhte vkt hum import/export ka use krte hai
 // na ke require/module.exports ka
 // kyuki react me hum es6 syntax ka use krte hai
 // es6 me import/export ka use hota hai
 // require/module.exports commonjs me use hota hai
 // react me hum es6 syntax ka use krte hai isliye hum import/export ka use krte hai
 // import/export ka use krte vkt\
 //   1. import krte vkt hum file ka extention .js/.jsx likhte hai
  // 2. export ke liye  : export default functionname likhte hai
    // export krne ke liye hum export {functionname1, functionname2} bhi likh skte hai
    // vaose tho react me har ek component ek alag function hona chaiye pr agr man lo humne 4
    // ek component me multiple function likh diye hai tho hum export {functionname1, functionname2} ka use kr ke unhe export kr skte hai
    // 

    // pr better tarika ye hai ki hum ek component me ek function likhe 
    // fir agr hume multiple functions chaiye tho hum ek or component bnaye
    // jisme ek function ho jo un functions ko import kr ke as a single unit return/export kr de

//react me hum class nhi de skte hume class ke jagha ClassName likhna pdta jo ki camel case me hai

//jsx me jo bhi code hum {} ke andar likhte hai wo javascript hota hai
//example :
// // function Double()
// {
//    return 
//    (
//       <>
//       <h1>2*2 = {2*2}</h1>
//       </>
//    )
// }
//

//go to Double.jsx file
//
//
//css add krne ke liye just import the css file in the component file
//example : import './Double.css'
//ab Double component me jo bhi css hogi wo apply ho jayegi


// next hum dekhenge props kya hote hai or unka use kaise krte hai
//props : properties hote hai jo hum ek component se dusre component me data transfer krne ke liye use krte hai
// props ko function ke argument ke roop me pass kiya jata hai
// likhne ka tarika : 
//  1. // function Product(props) {
//      console.log(props.title);
//
//     return (
//         <>
//         <h1>Title : {props.title}</h1>
//          <h1>Price : {props.price}</h1>
//         </>
//     )
// }

//2.
// function Product({title , price = 1 }) // price ka default value 1 set kr diya hai
//{

//     return (
//         <>
//         <h1>{title}</h1>
//         <h2>{price}</h2>
//         </>
//     );
// }

// can also check in Product.jsx file

// number likhne ke liye jaise price = 30000
// uske liye {} ka use krte hai
// mtlb jo bhi javascript expression hai uske liye {} ka use krte hai   
// mtlb price = 30000 ❌ hai or price = {30000} ✅ hai
//
//go to ProductTab.jsx
//

// hey
// now lets build a amazon product page with 4 products
// iska pura code hummne : 
// 1. amazonProduct.jsx
// 2. amazonProductTab.jsx
// in filesme likha hua hai

// now to add event listner like onClick , onMouseOver etc
// react me event listener add krne ke liye hum camel case ka use krte hai
// jaise html me onClick hota hai react me onClick hota hai
// example : 
// <button onClick={functionname}>Click Me</button>
//                      |
//                    sayHello   // only name likhna hai na ki sayHello() agr asia likha tho function execute ho jayga vhi

// functionname ek function hai jo button click hone pr call hoga
// ex : function sayHello(event){
//          console.log("Hello");
//           console.log(event);
//              event me event object hota hai jisme event se related sari information hoti hai
//       }
//


// hum kisi bhi chiz pr laga skte hai event listener jaise para, heading etc...

// onMouseOver , onMouseOut ka use krke hum hover effect bhi de skte hai
// example : 
// <h1 onMouseOver={functionname1} onMouseOut={functionname2}>Hover Me</h1>
//                      |                     |
//                 changeColor()        resetColor()

// onDoubleClick ka use krke hum double click event bhi handle kr skte hai
// example : 
// <h1 onDoubleClick={functionname}>Double Click Me</h1>
//                      |
//                 showMessage()

// go to form.jsx to see form handling in react

// next is State in react
//state : state ek object hota hai jo component ke data ko store krta hai
// state is a built in React object which is used to contain data or information about the component
// the compnents state can change over time, 
//and when their is  a state change ,  the component re-renders  itself

// state me stored data component ke re-render hone pr bhi bana rehta hai
// react me state ko manage krne ke liye hum useState hook ka use krte hai
// useState ek function hai jo react se import kiya jata hai

//hooks : 
//asal me kya tha ke phle react me class component ka use hota tha
// or ab functional component ka use hota hai
// tho class component me state vagera hote the jo ab functional me nhi hai 
// tho hume state vagera ko functional component me use krne ke liye hooks ka use krna pdta hai
// mtlb import krna pdta hai react se
//example : import { useState } from 'react';

// useState ek function hai jo 2 cheeze return krta hai
// 1. current state value
// 2. ek function jo state value ko update krta hai
// example :
// const [count, setCount] = useState(0);
//  |
// count : current state value
// setCount : function to update the state value
// useState(0) : initial state value // mtlb count ki initial value 0 hai

//now lets go to statebasics.jsx file to see state in action
// 


// next hai font awesome ka use krna 
// bhai font awesome ek icon library hai jiska use hum apne react application me icons add krne ke liye krte hai
// sbse phle humne font awesome ki cdn link index.html file me add krni hoti hai

// uske bad jha pr bhi icon lagana hota hai bs vha pr icon ka html code copy krke paste kr do


// bhai closure dekhte hai

// function outer()
// {
//    var b = 10;
//     function inner()
//     {
//       var a=20;
//       console.log(a+b);
//     }
//     
// }

// ab agr hum outer() ko call kee tho koi dikkat nhi 
//pr
// agr hum inner() ko call kre tho 
// function outer()
// {
//    var b = 10;
//     function inner()
//     {
//       var a=20;
//       console.log(a+b);
//     }
//     return inner;
// }
// uske liye hume inner function ko return krna pdta hai

// let fn = outer();// isne inner return kr diya
// fn(); // 30 
// sirf inner function ko call krne pr bhi wo apne parent function ke variable ko access kr skta hai
// yehi closure hai




// function init(){
//return 0;
//}
//let [count , setCount] = useState(init);
// yha pr ek important point ye hai ki useState ke andar jo function init hum de rhe hai
// use init() nhi likhna sirf init likhna hai
// agr init() likh diya tho count ki value tho 0 nhi hogi har re-render pr init() call hoga 
// man lo init function me kuch heavy computation hai tho har re-render pr wo computation hoga
// isliye hum sirf init likhte hai jisse ki wo function sirf initial render pr hi call ho

// now go to Ludo.jsx file 

// now go to ToDo.jsx

// uske bad lotterygame pr ja skte ho
// then form
// react me form handling krna bhi ek important topic hai
// form apni state khud manage krta hai
// pr hum chate hai ki react hi form ki state ko manage kre
// iske liye hum controlled components ka use krte hai
// controlled components : controlled components wo components hote hai jinke value react ki state se control hoti hai
// mtlb form ke input field ki value react ki state se aati hai or jab bhi input field me kuch change hota hai tho react ki state bhi update hoti hai
// is tarah se hum react ki state ko form ke input field se sync kr skte hai
// example : 
// go to NewForm.jsx file
// go to commentsForm.jsx file

//uske bad go to Comment.jsx file

// uske bad humne jokes react app bnaya hai 
// now lets see material ui
// material ui : material ui ek react component library hai jiska 
// use hum apne react application me pre built components use krne ke liye krte hai
// go to materialui.com for installation and components
// ab material ui ke components ko use krne ke liye hume unhe import krna pdta hai

// npm install @mui/material @emotion/react @emotion/styled
// npm install @mui/material @mui/styled-engine-sc styled-components
// npm install @mui/icons-material

//ye 3 commands run krne pdte hai material ui ke components use krne ke liye

// ab hum material ui ke components ko apne react application me use kr skte hai
// example : 
// go to Uimaterial.jsx file


