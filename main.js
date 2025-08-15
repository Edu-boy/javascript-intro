console.error('this is an error')
console.warn('this is a warning')

//Variable: let, const
//with let we can reasign values

let ages = 30;
console.log(ages);

//data types
//String, numbers, boolean, null, undefined

const name = 'john';
const age = 20;
const rating = 2.5;
const isCool = true;
const x =null;
const y = undefined;

console.log(name);
console.log(age);
console.log(rating);
console.log(isCool);

//Template String
console.log(`My name is ${name} and I am ${age}`);

const s = 'Hello World'

console.log(s);
console.log(s.length);
console.log(s.substring(0, 7));
console.log(s.toUpperCase());

const p = 'technology, computers, it, code';
console.log(p.split(', '));

//Arrays- variables that hold multiple values

const fruits =['apples', 'oranges', 'pears',];
console.table(fruits);
//if we want to access only one
console.log(fruits[2]);
//if we want to add to the end
fruits[3] = 'grapes';
//OR
fruits.push('mangos');
//to add at the begining
fruits.unshift('srtawberries');
//To remove the last
fruits.pop();
console.log(fruits);
console.log(Array.isArray(fruits));

//TO GET THE INDEX
console.log(fruits.indexOf('oranges'));

const person = {
    firstName: 'peter',
    lastName: 'joe',
    age: 40,
    hobbies: ['music', 'movies', 'sports'],
    address: {
        street: '50 main st',
        city: 'boston',
        state: 'MA'
    }
}

//TO ADD PROPERTIES
person.email ='peter@gmail';
console.log(person);


console.log(person.firstName, person.lastName);
console.log(person.hobbies[1]);
console.log(person.address.city);


for(let a =0; a< 10; a++){
    console.log(a);
    
}

const todos =[
    {
        id: 1,
        text: 'I am at home',
        isCool: false
    },
    {
        id: 1,
        text: 'He is here',
        isCool: true
    },
    {
        id: 1,
        text: 'Today is Monday',
        isCool: false
    }, 
    {
        id: 1,
        text: 'I am coding',
        isCool: true
    }
]

for(let todo of todos){
    console.log(todo);
    
}

console.log(todos[2].text.length);




    























