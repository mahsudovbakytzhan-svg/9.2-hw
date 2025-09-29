// 1 tapsyrma 
let count = 1;
while (count <= 10) {
    console.log(count);
    count++;
}
console.log("Finished counting to 10!");

//2 tapsyrma 
let num = 0;
while (num < 10){
    num++;
    if (num===5){
        continue;
    }
    console.log(num);
}

let count2 = 0;

while (count < 10) {
   console.log(count);
   count++;
   if (count === 8) {
       break; // Завершение цикла, когда count становится 5
   }
}
console.log("Finished counting to 8!");




// 3 tapsyrma 
let number =0;
do {
    console.log ("Number:"+ number);
    number ++;
} while (number < 5);
console.log("Finished counting to 5!!");
// do колданганда шартка карамастан бирден ыстейды
// шарт жалган болса да бирден ыстейды

// 4 tapsyrma
while (true){
    count = prompt("сан енгызыныз:");
    if (count === "8"){
        console.log("Дурус сан енгыздыныз!");
        break;
    }else{
        console.log ("Қате сан енгіздіңіз,қайтадан енгізіңіз!")
    }
}




//5 tapsyrma
for (let i=1; i<=10; i++){
    console.log(i);
}

// 7 tapsyrma
let number1 = [1,2,3,4,5];
for (let i=0; i<number1.length; i++){
    console.log(number1[i]);
}
  

//6 tapsyrma 
let num2 = 0;
for (;;){
    console.log("Num:"+ num2);
    num2++;
    if (num2 > 100){
        break;
    }
}




// 8 tapsyrma
// for  накты санын билгенде ыстейди
// while накты санын билмегенде ыстейди
// do while шартка карамастан бирден ыстейди

// 9 tapsyrma
 for (let i=10; i>=1; i--){
    console.log(i);
    }
console.log("Finished counting down from 10!");



// 10 tapsyrma
    for (let i=1; i<=20; i++){
        if (i%2 !==0){
            continue;
        }   
        console.log(i);
    }
