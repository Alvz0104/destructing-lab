// ===============================
// STEP 2: ARRAY DESTRUCTURING
// ===============================

const numbers = [10, 20, 30, 40, 50];

// Basic destructuring
const [a, b, c] = numbers;

console.log("a:", a); // 10
console.log("b:", b); // 20
console.log("c:", c); // 30

// Skipping elements
const [first, , third] = numbers;

console.log("first:", first); // 10
console.log("third:", third); // 30

// ===============================
// STEP 3: OBJECT DESTRUCTURING
// ===============================

const person = {
  name: "John",
  age: 25,
  city: "Manila"
};

// Extract properties
const { name, age, city } = person;

console.log(name);
console.log(age);
console.log(city);

// ===============================
// STEP 4: ADVANCED DESTRUCTURING
// ===============================

const user = {
  id: 1,
  profile: {
    username: "james123",
    email: "james@gmail.com"
  }
};

// Nested destructuring
const {
  profile: { username, email }
} = user;

console.log(username);
console.log(email);

// Default values + renaming
const student = {
  fullName: "Anna"
};

const { fullName, grade = "No Grade Yet" } = student;

console.log(fullName);
console.log(grade);

// ===============================
// STEP 5: FUNCTION DESTRUCTURING
// ===============================

// Without destructuring
function displayUser(user) {
  console.log(user.name, user.age);
}

// With destructuring
function showUser({ name, age }) {
  console.log(`Name: ${name}, Age: ${age}`);
}

const user1 = {
  name: "Rahul",
  age: 22
};

displayUser(user1);
showUser(user1);