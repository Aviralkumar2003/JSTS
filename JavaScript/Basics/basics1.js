//array

const myArray=[0,1,2,3,4];
console.log(myArray);

const myArr2=new Array(1,2,3,4,5);
console.log(myArr2);
myArr2.push(6);
console.log(myArr2);
myArr2.pop();
console.log(myArr2);

console.log(myArr2.indexOf(2));
console.log(myArr2.includes(4));


// myArr2.unshift(7); //Ads element to start of the array
// myArr2.shift(); //removes element from the start of the array

//slice -> slice(a,b) a inclusive, b not inclusive
const newarray1=myArr2.slice(0,3);
console.log(newarray1);
console.log(myArr2);

//splice ->portion of that array is completely removed from original array, splice(a,b) both a and b inclusive
const newarray2=myArr2.splice(0,3);
console.log(newarray2);
console.log(myArr2);




console.log("----------------------------------------------------------------------------------------------");

const marvel=["Spiderman","IronMan"];
const marvel2=["Spiderman","IronMan"];
const dc=["Batman","Superman"];

marvel.push(dc);
console.log(marvel);

const heros=marvel2.concat(dc);
console.log(heros);

const newheros=[...marvel2,...dc];
console.log(newheros);


const another_array=[1,2,3,[4,5],[6,[7,8]]];
const adv_another_array=another_array.flat(2);

console.log(adv_another_array);

console.log(Array.from("AVIRAL"));
console.log(Array.isArray("AVIRAL"));

console.log(Array.of(1,2,3,4,5));