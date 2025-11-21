// Masala-1

let res = Math.trunc( Math.random() * 1000000)
console.log(res);
// masala-2
let Numbers = [15, 12, 72, 39, 90];
let maxnum = Math.max(...Numbers);
let minnum = Math.min(...Numbers);
console.log(`eng katta son :  ${maxnum}  eng kichik son : ${minnum}`);
// masala-3

// masala-4
let radius = 4
let maydon = Math.PI * Math.pow(radius , 2);
console.log(`Aylana yuzi: (r = ${radius}: ${maydon.toFixed(2)})`);
//  masala-5
let arfmetik = function(a, b, c){
    let arf = (a + b + c) / 3
    return Math.round(arf)
}
console.log(arfmetik(1,20,3));
// masala-6
let butun = Math.floor(Math.random() * 50) + 1
console.log(`1 dan 50 gacha tasodifiy butun son ${butun}`);
// masala-7
let son =  +prompt("son Kiriting:")
let hisob = () =>{
    try{
        if (son < 0 ) {
            throw new Error("Xato manfiy sondan ildiz chiqmaydi!");
        }
        console.log(Math.sqrt(son));
    }
    catch(xatolik){
            console.log(xatolik.message);
            
    }
}
hisob()
// masala-8
let arr =[];
let i = 1;
while ( i <= 500) {
    if (i % 7 == 0) {
        arr.push(i)
    }
    i++;
}
console.log(arr);

// masala-9
let number ="12345"
let summa = 0
let n = 0
while( n  < number.length ){
summa += number[n]-0
n++
}
console.log(summa);
// masala-10
let soz = "";
while (soz !== "stop") {
    soz = prompt("So'z kiriting ('stop' yozsangiz to'xtaydi):");
}
// masla-11
function fn(){
    let res = [ 0, 1];
    while (res[res.length - 1]  < 100) {
        if ((res[res.length - 1] + res[res.length - 2]) < 100) {
            res.push(res[res.length - 1] + res[res.length -2]) 
        }else{
            break
        }
        
    }
    console.log(res);
    
}
fn()
// masala-12
let numm = 5
let fak = 1
k = 1
while ( k <= numm) {
    fak = fak * k
    k++
}
console.log(fak);

// masala-13
let pass;
do {
  pass = +prompt("Parolni kiriting (Parol: 12345)");
  
  if (pass === 12345) {
    console.log("Parol muvaffaqiyatli!");
  } else {
    console.log("Parol xato! Qayta urinib ko'ring.");
  }

} while (pass !== 12345);

// masala-14
let son1 = +prompt("son kiriting va toping:")
 let j = 0
 let count = 0
 do{
    if(son == j){
        count++
    }
    j++
 }
 while(j <= 20)
    console.log(count > 0 ? "Topdingiz" : "topaolmadingiz");

//  masala-15
let sum = 0;
let count1 = 0;
let son2;

do {
    son2 = +prompt("Son kiriting (0 - to'xtash):");
    if (son2 !== 0) {
        sum += son2;
        count1++;
    }
} while (son2 !== 0);

console.log("O'rtacha:", sum / count1);


// masala-16
let  fasl = +prompt("Qaysi fasl ekanini bilish uchun. Oy raqamini kiriting")

switch (fasl) {
    case 1:
        console.log("Qish");
        break;
         case 2:
        console.log("Qish");
        break; 
        case 3:
        console.log("Bahor");
        break; 
        case 4:
        console.log("Bahor");
        break; 
        case 5:
        console.log("Bahor");
        break;
         case 6:
        console.log("Yoz");
        break;
         case 7:
        console.log("Yoz");
        break;
         case 8:
        console.log("Yoz");
        break;
         case 9:
        console.log("Kuz");
        break;
         case 10:
        console.log("Kuz");
        break;
         case 11:
        console.log("Kuz");
        break;
         case 12  :
        console.log("Qish");
        break;
    default:
console.log("bu songa aloqador fasl yo'q");

        break;
}

// masala-17
let DOLLAR = 12040
let RUBL = 149
let EURO = 13967

let money = prompt("Kistangizda qancha pul bor (So'mda)")-0
let Valyutaariboshlash = prompt("rubl , dollor , euro")

switch (Valyutaariboshlash) {
    case "dollor":
        console.log(Math.trunc(money / DOLLAR));
        break;
      case "rubl":
        console.log(Math.trunc(money / RUBL));
        break;  case "euro":
        console.log(Math.trunc(money / EURO));
        break;
    default:
        console.log("Ishlagan tishlaydi");
        break;
}

// masala-18

let ball = +prompt("ball qoying:")

switch (true) {
        case ball > 90:
        console.log("A");
        break;
        case ball > 80:
        console.log("B");
        break;
        case ball > 65:
        console.log("C");
        break;
        case ball > 50:
        console.log("D");
        break;
        case ball > 5:
        console.log("E");
        break;
    default:
        console.log("Bal yetarli emas yoki bunday bal mavjud emas");
        break;
}


// masala-19
let hafta = +prompt("Hafta raqamini kiriting 1 dan 7 gacha")

switch (hafta) {
    case 1:
        console.log("Dushanba:Ish kuni");
        break;
     case 2:
        console.log("Seshanba:Ish kuni");
        break;
     case 1:
        console.log("Chorshanba:Ish kuni");
        break; 
     case 1:
        console.log("Payshanba:Ish kuni");
        break;
     case 1:
        console.log("Juma:Ish kuni");
        break;
     case 1:
        console.log("Shanba:Dom olish kuni");
        break;
         case 1:
        console.log("Yakshanba:Dam olish kuni");
        break;
    default:
        break;
}
// 20 dan 26 gacha maslalalar mavzusi hali o'tilagan 
//     Qo'shimcha maslalalar
//     masala-1
a = 3
b = 7
c = 9

if (a > b && a > c) {
    console.log("A Katta");
}else if( b > a && b > c){
    console.log("B Katta");
}else{
    console.log("C Katta");
}
// masala-2
function yigindi(son) {
    let sonlar= 0;
    let sonn1 = son.toString();
    for(let belgi of sonn1){
        sonlar = sonlar + Number(belgi);
}
return sonlar;
}
console.log(yigindi(12345));
// maslala-3 oldin ishlangan 
// masala-4

function unli() {
    let matn = prompt("Matnlardan unlilarni topsih")
    let hisob = [];
    let unlilar = "aeuioAEOUI";
    for(let harf of matn){
        if (unlilar.includes(harf)) {
            hisob.push(harf);
        }
    }
    return hisob
}
console.log(unli());

// masala-5
function juftlarniAjrat(massiv) {
    return massiv.filter(son => son % 2 === 0);
}
console.log(juftlarniAjrat([1, 2, 3, 4, 5, 6])); 

// masala-6
let sonamal1 = +prompt("birinchi sonni kiriting ")
let amal = prompt("qanday amal bajarmoqchisiz ")
let sonamal = +prompt("ikkinchi sonni kiriting ")
switch (amal) {
    case "+":
        console.log(sonamal1 + sonamal);
        break;
         case "-":
        console.log(sonamal1 - sonamal);
        break;
          case "*":
        console.log(sonamal1 * sonamal);
        break;
          case "/":
        console.log(sonamal1 / sonamal);
        break;
        default:
        console.log("Bunday amal mavjud emas");
        break;
}
const tubaniqla = (n) => {
    for( let i = 2; i < n; i++ ){
        if( n % i === 0  ){
          return "Tub emas"
        }
    }
    return "Tub son"
}
console.log((tubaniqla(9)));

// masala-7
let arr1son = [ 1 ,2 ,3 -2 ,-9, 10 ,2 ];
let counts1 = 0
let counts2 = 0
function fns() {
    for(i = 1; i < arr1son.length; i++ ){
        if (arr1son[i] < 0) {
           counts1++
        }else{
            counts2++
        }
    }
    return {manfiylar: counts1, musbatlar: counts2 };
}
console.log(fns());

// masasla-8
let qiymat = [1 ,2 ,3 ,4 ,5 ,6]
qiymat.reverse()
console.log(qiymat);

let space = "Sa  l om"
let resp = ""
for(value of space){
    if (value !== " ") {
        resp+=value
    }
}
console.log(resp);





