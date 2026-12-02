// Q3. Convert JSON string into a JavaScript object
let student = '{"name":"Ravi","age":24}';

const obj = JSON.parse(student);
console.log(obj.name);
