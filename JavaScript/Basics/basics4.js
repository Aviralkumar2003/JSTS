const myNums=[1,2,3,4,5,6,7,8,9,10];

const newnums=myNums.filter((num)=>num>4);

console.log(myNums);
console.log(newnums);

const newnums2=myNums.map((num)=>num+10);

console.log(newnums2);
console.log(myNums);

const initialval=0;

const myTotal=myNums.reduce((acc,val) =>{
    return acc+val
},initialval);

console.log(myTotal);
