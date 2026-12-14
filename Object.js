const obj = {

}

// Insert
obj.name = "Rajesh";

let age = 25
obj[age] = "25 is age!"; // age is an identifier, so JavaScript searches for a variable named age
//Remember: obj[age] uses the value of the variable age as the key ("25")
//   but
obj["age_in_months"] = 74;  // "age" is a string literal/value

// you and also store symbol
const secretId = Symbol("id")
obj[secretId] = 999;

// to add keyname with space
function addProperty(ref) {
  ref["aadhar number"] = "1234 45678 7893"
}
addProperty(obj);
//  with the same way you can also add function in object 
function addMethod(ref) {
  ref.greet = function () {
    console.log("Hello " + this.name);
  };
}
addMethod(obj);

obj[1] = "number"; // converted to "1" internally


// Get
console.log(obj.name);
// JavaScript objects do not support offset/index-based access like arrays.
// console.log(obj[1]); 
console.log(obj["aadhar number"]);
console.log(obj[secretId]);
console.log(obj["1"], " ", obj[1]);
console.log(obj[25])
console.log(obj.age_in_months)
console.log(obj.greet())

console.log("--------------------------------------------------")
console.log("using objects")

console.log("KEYS: ", Object.keys(obj));
console.log("VALUES: ", Object.values(obj));
console.log("OBJECT: ", Object.entries(obj));


console.log("--------------------------------------------------")

console.log("using loops")

// looping
for (let key in obj) {
  console.log(key, ":", obj[key]);
}
// also done with
// for(let [key, val] of Object.entries(obj)){
//     console.log(key, val);
// }

console.log("--------------------------------------------------")
console.log("destructuring");
// "aadhar number" contains a space, so use property "alias"
const { name, "aadhar number": aadharNum, 1: one } = obj;
// although 1 is treated as a string in a object but while destructuring the variable name cannot start with digit
console.log(name, aadharNum, one)


console.log("--------------------------------------------------")
console.log("Nested object")
const user = {
  name: "Xyz",
  address: {
    state: "Maharashtra",
    city: "Pune",
    pincode: 411041,
  }
}
console.log(user.address);
console.log(user.address.city);

// if you do 

// const user2 = user;

// both user2 and user will point to same object referance.
// if you want to create separate object then use spread operator it 

// const user2 = {...user};

// Naw both are independant objects 
// but only for 1st level for 2nd and 2nd onwords referance will be same
// e.g. name = "xyz" will not change but city from address will change.
// this is known as "SHALLOW COPY"

// to achieve "DEEP COPY" use structuredClone method
const user2 = structuredClone(user);
