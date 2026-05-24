const promiseOne=new Promise(function(resolve,reject){

    setTimeout(function(){
        console.log("Async task is complete - Promise 1");
        resolve()
    },1000)
});

promiseOne.then(function(){
    console.log("Promise Consumed - Promise 1");
});

new Promise(function(resolve,reject){
    setTimeout(function() {
        console.log("Async task - Promise 2");
        resolve();
    },1000);
}).then(function(){
    console.log("Async resolved - Promise 2");
});


const promiseThree=new Promise(function(resolve,reject) {
    setTimeout(function(){
        resolve({username:'Aviral',email:"aviral@gmail.com"});
    },1000);
});

promiseThree.then(function(user){
    console.log(user," - Promise 3");
})



const promiseFour=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve({username:"aviral",pwd:"123"});
        }else{
            reject("Error: Something Went Wrong - Promise 4");
        }
    },1000);
});

promiseFour.then((user)=>{
    console.log(user, " - Promise 4");
    return user.username;  //whatever is returned here is accepted as the parameter in the next .then chain
}).then((username)=>{
    console.log(username, " - Promise 4");
}).catch(function(error){
    console.log(error);    
}).finally(()=>console.log("Finally Block Exec - Promise 4"));



const promisefive=new Promise(function(resolve,reject){
    setTimeout(function(){
        let error=true;
        if(!error){
            resolve({username:"aviral5",pwd:"12345"});
        }else{
            reject("Error: JS Went Wrong - Promise 5");
        }
    },1000);
});

async function consumePromiseFive(){
    try {
        const response=await promisefive;
        console.log(response, " - Promise 5");
    } catch (error) {
        console.log(error);
    }
};

consumePromiseFive();


async function getAllUsers(){
    try {
        const response=await fetch('https://jsonplaceholder.typicode.com/users');
        const data=await response.json();
        console.log(data);
    } catch (error) {
        console.log(error, " - Promise 6");
    }
}

getAllUsers();



fetch('https://jsonplaceholder.typicode.com/users').then((response)=>{
    return response.json();
}).then((data)=>{console.log(data)}).catch((error)=>console.log(error));