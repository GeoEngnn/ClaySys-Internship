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
