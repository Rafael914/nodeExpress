//modules
// const john ='john'
// const peter ='peter'
const {john, peter} = require('./4-names')
const sayHi = require('./5-utils')
const chickenBacon = require('./6-alternative-flavor')
require('./7-mind-grenade')
// console.log(names);




sayHi('susan');
sayHi(john);
sayHi(peter);
console.log(chickenBacon)
