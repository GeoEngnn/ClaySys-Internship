// const Btn =document.querySelector('button')

// // Btn.onclick =(evt) =>{
// //     console.log('It was a button click !');
// //     alert('It was a button click !');
// //     console.log(evt.type);
// // }


// // Btn.addEventListener('click',(evt)=>{
// //     alert('It was a button click !');
// //     console.log(evt.type);
// // })

// // const new_fn = ()=>{
// //     alert('It was a nyc button click !');
// // }


// // Btn.addEventListener('click',new_fn);

// // Btn.removeEventListener('click',new_fn);



// // const body =document.querySelector('body');
// // const newBtn =document.querySelector('button');
// // let bg_color = 'white';

// // newBtn.addEventListener('click',()=>{
// //     if (bg_color ==='white') {
// //         body.style.backgroundColor = 'black';
// //         bg_color ='black';
// //     }
// //     else{
// //        body.style.backgroundColor = 'white';
// //         bg_color ='white'; 
// //     }

// // });


// // const student = {
// //   fullName: "Arjun Nair",
// //   age: 20,
// //   course: "Computer Science",
// //   isEnrolled: true,
// //   grades: [88, 92, 95] ,
// //   printDetails :function() {
// //     console.log(this.fullName);
// //     console.log(this.age);
// //   }
// // };




// // const emp ={
// //     salary : 1000 ,
// //     calSal(){
// //         console.log("total salary",this.salary*30)
// //     }
// // }

// // const new_emp ={
// //     salary : 2000,
// // }

// // new_emp.__proto__ = emp ;

// // new_emp.calSal();





// // class ToyotaCar{
// //     constructor(carName){
// //         this.car = carName;
// //         console.log(this.car)
// //     }
// //     start(){
// //         console.log('is started');
// //     }
// //     stop(){
// //         console.log('is stopped');
// //     }
// // }
// // let cars =new ToyotaCar('Innova');




// class Parent{
//     hello(){
//         console.log('Hello!')
//     }
//     constructor(name){
//         console.log('normal super calls parents constructor')
//         this.name=name
//     }
//     greet(){
//         console.log('Savatika!!')
//         console.log('return to caller')
//     }
// }

// class child extends Parent{
//     constructor(){
//         super('bahubali');
//     }
//     greet(){
//         super.greet();
//         console.log('Hola!!',this.name);
//     }
// }

// let child_obj =new child();

// class User {
//     constructor(){
//         this.fname="Geo";
//         this.email="geo123@gmail.com";
//     }
//     view(fname,email){
//         this.fname =fname;
//         this.email=email
//         console.log(this.fname)
//         console.log(this.email)
//     }
// }

// class Admin extends User {
//     edit(){
//         this.fname ="Geo Thomas"
//         this.mail ="geo123@gmail.com";
//         super.view(this.fname,this.email);
//     }
// }

// let admin = new Admin();


// function hello(){
//     console.log('hello');
// }
// hello();


// setTimeout(hello,4000);

// setTimeout(()=>{
//     console.log("hello!");
// },4000);


// function sums (a,b) {
//     console.log(a+b);
// }

// function calculator (a,b,sumCall) {
//     sumCall(a,b);
// }
// calculator(2,3,sums);

// const sum =() =>{
//     console.log('hello!')
// }
// setTimeout(sum,4000)



// function getData(dataId,getNextdata){

//     setTimeout(()=>{
//         console.log(dataId+" "+"is the data")
//         if (getNextdata){
//             getNextdata();
//         }
//     },2000)
// }

// getData(1,()=>{
//     console.log('getting next data')
//     getData(2,()=>{
//     console.log('getting next data')
//     getData(3,()=>{
//     console.log('getting next data')
//     getData(4,()=>{
//         console.log('got all the data')
//     })
//     })
// })
// })
    
// let a=12
// let b =3

// let promise = new Promise((resolve,reject) =>{
//     console.log("trying promise")
    
//     try{
//         console.log(a+c)
//     }
//     catch(err){
//         console.log(err)
//     }
//     if (err){
//         reject(err)
//     }
//     else{
//         resolve('sucess')
//     }
// });








// function getData(dataId) {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             if (dataId) {
//                 console.log('data', dataId);
//                 resolve("success");
//             }
//             else {
//                 reject('failed');
//             }
//         }, 5000);
//     });
// }

// let promise = getData(456);
// console.log("A Promise object is created immediately.")

// promise.then((res) => {
//     console.log('req', res);
//     new_promise=getData(123);
//     new_promise.then((res) => {
//     console.log('req', res);

//     });
// });

// promise.catch((err) => {
//     console.log('req', err);
// });


// console.log("Waiting to know req was sucess or failure")




// function api() {
//     return new Promise((resolve,reject)=>{
//     setTimeout(()=>{
//         console.log("Weather Data");
//         resolve('Data feteched')
//     },3000)
//     })
// }

// async function getWeatherdata(){
//     await api();
//     console.log('Here is your data!..')
// }

// getWeatherdata();












function getData(data){
    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            if (data){
                resolve("sucess")
                console.log("data:",data)
            }
            else{
                reject("failure")
            }
        },3000);
    });
}

(async () =>{
const p1 = await getData(123);
console.log(p1)
const p2 = await getData(345);
console.log(p2)
const p3 = await getData();
console.log(p3)
}) () ;
