function calculateCartPrice(val1,val2,...num1) {
    return num1;
}

console.log(calculateCartPrice(200,300,400,600));



console.log("------------------------------------------------------------------");

const user={
    username:"Aviral",
    price:99,

    welcomefunction:function() {
        console.log(`Hello ${this.username}`);
    }
}

user.welcomefunction();




console.log("------------------------------------------------------------------");




const bev=() =>{
    console.log("Arrow function");
}

bev();

const sum=(num1,num2) =>{
    console.log(num1+num2);
}

sum(4,5);

const sum2=(num1,num2) =>console.log(num1+num2);

sum2(4,5);


