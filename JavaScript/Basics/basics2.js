//singleton objects made from constructor

//object literals

const JsUser={
    name:"Aviral",
    age:20,
    location:"Pune",
    email:"aviralkumar2003@gmail.com",
    isAdult:true,
    lastChecked:["M","T","W"]
}

JsUser.greeting=function() {
    console.log("Hello");
}

JsUser.advGreeting=function() {
    console.log(`Hello ${this.name}`);
}

console.log(JsUser.name);

JsUser.name="Aviral Kumar";
console.log(JsUser["name"]);

Object.freeze(JsUser); //No more changes are propogated

JsUser.name="Aviralllllll";
console.log(JsUser.name);

JsUser.greeting();
JsUser.advGreeting();




console.log("----------------------------------------------------------------------------");


const obj1={
    a:1,
    b:2
}

const obj2={
    c:3,
    d:4
}

const advobj=Object.assign({},obj1,obj2); //{} -> target others are source, source is merged to target and target is returned
console.log(advobj);

const advobj2={...obj1,...obj2};
console.log(advobj2);

console.log(Object.keys(advobj2));
console.log(Object.values(advobj2));
console.log(Object.entries(advobj2));



console.log("----------------------------------------------------------------------------");

//Data destructure


const course={
    coursename:"DSA",
    price:99,
    courseInstructor:"Aviral"
}

const {courseInstructor : instructor}=course; //extracts courseInstructor value and assigns in instructor variable

console.log(instructor);