// let n =prompt('Enter the number :');
// let sum=0;

// for (let i=1 ; i<=n ; i++){
//     sum+=i
// }
// console.log(sum); // loop varibales value are valid till the loop finishes.........


// let i = 1;
// while(i<=5) {
//     console.log('While');
//     i++;
// }

//  

// let s = 'Hello';
// let cnt= 0;

// for (let str in s){
//     cnt +=1
// }
// console.log('The lenght of word is',cnt);


// const student = {
//     name: "Geo",
//     age: 22,
//     course: "Computer Science",
//     college: "College of Engineering Poonjar",
//     isGraduated: true
// };

// for (let obj in student){
//     console.log(student[obj])
// }



// i=0
// while (i<=100){
//     console.log(i)
//     i+=2
// }


// for (let i=0 ; i<=100 ; i+=2){
//     console.log(i)
// }


// let game_num = 12;

// while (true){
//     let guess_num = Number(prompt("Enter the guessss number:"))
//     if (guess_num === game_num){
//         alert('Guessed right! , Game over')
//         break
//     }
//     else{
//         alert('Guessed Wrong! , Try again')
//     }
// }


// for (let i=0 ; i<5 ; i++){
//     console.log('🤷‍♂️👻⭐')
// }

// let i=1;
// while (i<=5){
//     console.log('🤷‍♂️👻⭐');
//     i++;
// }


// for (let i= 2;i>=1;i++){
//     print('gao')
// }

// console.log('Hai')

// let i= 1;
// do{
//     console.log(i);
//     i++;
// }while (i<=5);


// const student = {
//     name: "Geo",
//     age: 22,
//     course: "Computer Science",
//     college: "College of Engineering Poonjar",
//     skills: ["JavaScript", "Python", "SQL"],
//     isGraduated: true
// };

// for (let i of Object.keys(student)){
//     console.log(student[i])
// }

// for(let i=0;i<=100;i+=2){
//     console.log(i)
// }


// const org_num =23;
// let guess_number =0;

// while(guess_number!=org_num){
    
//     guess_number =prompt('Guess and enter the number:');
//     console.log('You guessed Wrong enter again');
// }
// console.log('You guessed right');




// const greet ='            Good Morning   ';

// console.log(greet.length)
// console.log(greet.split())
// console.log(greet.toUpperCase())
// console.log(greet.toLowerCase())
// console.log(greet)
// console.log(greet.trimEnd())
// console.log(greet.slice(3,6))
// console.log(greet.replace('G','f'))
// console.log(greet.charAt(3))



// const greet ='            Good Morning   ';
// console.log(greet)

// console.log(greet.trim())


// str1 = 'hai'
// str2= 'nigga!'

// console.log(str1,''+str2);
// console.log(str1.concat(str2))

// str1 = 'hai'

// console.log(str1.replace('ai','1235555555555556'))


// const fullname =prompt('Enter your full name :')
// const username = '@'+ fullname + fullname.length

// console.log(username)

// const arr = [7,5,2,6,4]
// let sum = 0

// for (let i of arr){
//     sum += i
//     console.log(i)
// }
// console.log(sum)

// let arr =[1,2,3,4,5,6]

// console.log(arr)

// let arr =[1,2,3,4,5]
// let arr_sum = 0

// for (let i in arr){
//     arr_sum += arr[i]
// }
// console.log(arr_sum);

// let i =0
// while (i < arr.length) {
//     arr_sum += arr[i]
//     i++;
// }
// console.log(arr_sum)

// do{
//     arr_sum += arr[i]
//     i++
// }while (i < arr.length)
// console.log(arr_sum)

// let marks =[85,97,44,37,76,60]
// let avg=0

// for (let i in marks){
//     avg += marks[i]
// }
// avg /=marks.length
// console.log(avg)

// let prices = [250,645,300,900,50]
// let discount=[]

// for (let i in prices) {
//     discount.push(prices[i]-prices[i]*0.1)
// }
// console.log(discount)

// if (prices.includes(250)){
//     console.log('Happy')
// }


// let prices = [250,645,300,900,50]

// const price = prices.slice(1)

// console.log(price) 



// function Addition(a,b){
//     return a+b;
// }


// const a=Number(prompt('Enter your number:'));
// const b=Number(prompt('Enter your number:'));

// console.log(Addition(a,b));




// const res =(a,b) =>{
//     console.log(a+b)
// }

// res(3,10) 


// const print = () =>{
//     console.log('hello!')
// }


// const vowels = (str) =>{
//     let cnt =0
//     for (let i in str){
//         if (vowel.includes(str[i])){
//             cnt +=1
//         }
//     }
//     return cnt
// }

// const vowel = 'aeiou'
// console.log(vowels('batesmane'))




// function op(add,sub){
//     add(2,3);
//     sub(3,1);
// }

// function add(a,b){
//     console.log(a+b)
// }
// function sub(a,b){
//     console.log(a-b)
// }

// op(add,sub);

// arr=[1,2,3,4,5]

// arr.forEach((num,idx) => {
//     console.log(num,idx)
// });

// function print(v){
//     console.log(v)
// }
// arr.forEach(print)


// function Outer(){
//     console.log('Outer')
//     function Inner(){
//         console.log('Inner')
//     }
//     return Inner ;
// }

// const x = Outer();
// x();










// const arr=[1,2,3,4,5]

// let calsq =(v) =>{
//     console.log(v**2)
// }

// arr.forEach(calsq)




// const nums=[23,34,67]

// // const newArr = nums.map((v) => {
// //     return v*2
// // });

// // console.log(newArr)


// const num=[23,34,67]

// const nuArr = nums.forEach((v) => {
//     return v*2
// });

// console.log(nuArr)




// const arr =[1,2,3,4,5]

// const Maparr =arr.map((val) => {
//     if (val % 2 == 0){
//         return val
//     }
//     return 0
// });
// console.log(Maparr)

// const filterArr = arr.filter((val) => {
//     if (val % 2 == 0){
//         return val
//     }
// });
// console.log(filterArr)






// const redArr = arr.reduce((prev,curr) =>{
//     if (prev > curr) {
//         return prev
//     }
//     return curr
// });
// console.log(redArr)


// const output = arr.reduce((acc,curr) =>{
//     if (curr in acc){
//         acc[curr] += 1
//     }
//     else{
//     acc[curr] = 1
//     }
//     return acc 
// },{});
// console.log(output)


// const marks = [87,93,64,99,86]

// const res = marks.filter((mark) => {
//     if (mark >= 90){
//         return mark
//     }
// });
// console.log(res)

// let n = Number(prompt('Enter the number:'))

// let arr =[];

// for (let i =1 ;i<=n ;i++){
//     arr.push(i)
// }
// console.log(arr)


// const add =arr.reduce((acc,curr) =>{
//     return acc + curr 
// },0);
// console.log(add)


// const mul =arr.reduce((acc,curr)=>{
//     return acc *curr 
// },1);
// console.log(mul)