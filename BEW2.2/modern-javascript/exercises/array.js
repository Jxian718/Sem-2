// Arrow Functions and Array Methods in JavaScript //
const numbers = [1, 2, 3, 4, 5];

// 1. .map() method and Arrow Functions
const squared = numbers.map((num) => num * num);
console.log(squared);

// 2. .filter() method and Arrow Functions
const greaterThanTwo = numbers.filter((num) => num > 2);
console.log(greaterThanTwo);

// 3. .forEach() method and Arrow Functions
numbers.forEach((num) => console.log(num));

// 4. .find() method and Arrow Functions
const firstDivisibleByThree = numbers.find((num) => num % 3 === 0);
console.log(firstDivisibleByThree);

// 5. Chaining Methods
const result = numbers.filter((n) => n > 2).map((n) => n ** 2);
console.log(result);

// Advanced Array Methods and Arrow Functions in JavaScript //
const books = [
  { title: "The Great Gatsby", author: "F. Scott Fitzgerald", ratings: 5 },
  { title: "To Kill a Mockingbird", author: "Harper Lee", ratings: 4.5 },
  { title: "1984", author: "George Orwell", ratings: 4.7 },
  { title: "The Catcher in the Rye", author: "J.D. Salinger", ratings: 4 },
  { title: "Moby-Dick", author: "Herman Melville", ratings: 3.5 },
];

// 1. .filter() and Arrow Functions
const highlyRated = books.filter((book) => book.ratings > 4);
console.log(highlyRated);

// 2. .map() method and Arrow Functions
const titles = books.map((book) => book.title);
console.log(titles);

// 3. .find() method and Arrow Functions
const book1984 = books.find((book) => book.title === "1984");
console.log(book1984);

//  4. .sort() method and Arrow Functions
const sortedBooks = [...books].sort((a, b) => b.ratings - a.ratings);
console.log(sortedBooks);

// 5. Chaining Methods
const topTitle = [...books]
  .sort((a, b) => b.ratings - a.ratings)
  .map((book) => book.title)[0];
console.log(topTitle);
