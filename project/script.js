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
// break колдансам 4 тен кейын сан шыкпайды
// сontinue колдансам 5 санын шыгармайды

// 3 tapsyrma 
let number =0;
do {
    console.log ("Number:"+ number);
    number ++;
} while (number < 5);
console.log("Finished counting to 5!");
// do колданганда шартка карамастан бирден ыстейды
// шарт жалган болса да бирден ыстейды

// 4 tapsyrma
let sum=0;
while (true){
  console.log("Sum:"+ sum);
  sum++;
  if (sum===10){
    break;
  }
}
console.log("Finished summing to 10!");
//10 жеткенде токтайды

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
for (;;){
    console.log("Infinite loop");
    break;
}
// break колданганда 1 рет ыстейди
// шарт жазбасак да болады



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
