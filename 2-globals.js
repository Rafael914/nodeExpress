//modules
//CommonJS,every file is module (by default)
const secret ="super secret";
const john ='john'
const peter ='peter'


const sayHi = (name) => {
    console.log(`Hello there ${name}`);
}

sayHi('susan');
sayHi(john);
sayHi(peter)
