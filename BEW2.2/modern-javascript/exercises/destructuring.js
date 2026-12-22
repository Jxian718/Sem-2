// Destructuring Assignment and Spread Operator 1 //

// 1.Destructuring Assignment
const student = {
  id: "101",
  name: "John Doe",
  courses: ["Math", "English", "Science"],
  parents: {
    father: "Mr. Doe",
    mother: "Mrs. Doe",
  },
};
const { id, name, courses } = student;
const { father, mother } = student.parents;
console.log(id);
console.log(name);
console.log(father);

// 2. Spread Operator
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1, ...arr2];
const arr4 = [...arr1];
console.log(arr3);
console.log(arr4);

// 3. Destructuring and Spread Together
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const [a, b, c, d, e, ...secondHalf] = numbers;
const firstHalf = [a, b, c, d, e];
console.log(firstHalf);
console.log(secondHalf);

// 4. Spread Operator with Functions
const nums = [1, 2, 3];
function sum(a, b, c) {
  return a + b + c;
}
console.log(sum(...nums));

// Destructuring Assignment and Spread Operator 2 //

// 1. Destructuring Assignment
const book = {
  title: "The Hobbit",
  author: "J.R.R. Tolkien",
  characters: ["Bilbo", "Gandalf", "Thorin", "Smaug"],
  publication: {
    year: 1937,
    publisher: "George Allen & Unwin",
  },
};

const { title, author, characters } = book;
const { year, publisher } = book.publication;

console.log(title);
console.log(author);
console.log(characters);
console.log(year);
console.log(publisher);

// 2. Spread Operator
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const obj3 = { ...obj1, ...obj2 };
const obj4 = { ...obj1 };

console.log(obj3);
console.log(obj4);

// 3. Destructuring and Spread Together
const data = {
  numbers1: [1, 2, 3, 4],
  numbers2: [5, 6, 7, 8],
};

const { numbers1: array1, numbers2: array2 } = data;
const array3 = [...array1, ...array2];
console.log(array1);
console.log(array2);
console.log(array3);
