// 1. Type annotations
let awesomeName = "shakeAndBake";
awesomeName = "something";
awesomeName = awesomeName.toUpperCase();
console.log(awesomeName);

let amount = 6;
amount = 12 - 1;
// amount = 'string'

let isAwesome = true;
isAwesome = false;
// isAwesome = 'shakeAndBake';

let name = "Raul";
// name = 12;
console.log(name.concat(" is awesome!"));

let age = 40;
// age = '41';
console.log(age.toFixed(2));

let isRaulAwesome = true;
// isRaulAwesome = 'yes';

if (isRaulAwesome) {
  console.log("Raul is awesome!");
}

// 2. Uniton and any type
let tax: number | string = 10;
tax = "10%";

let requestStatus: "pending" | "success" | "error" = "pending";
requestStatus = "error";

let notSure: any = 4;
notSure = "maybe a string instead";

const books = ["1984", "Brave New World", "Fahrenheit 451"];

let foundBook: string | undefined;

for (let book of books) {
  if (book === "1984") {
    foundBook = book;
    foundBook.toUpperCase();
    break;
  }
}

console.log(foundBook?.length);

let discount: number | string = 20;
discount = "20%";
// discount = true;

let orderStatus: "pending" | "shipped" | "delivered" = "pending";
orderStatus = "shipped";
// orderStatus = "canceled";

//3. Arrays and objects
let prices: number[] = [9.99, 19.99, 29.99];
let fruit: string[] = ["apple", "banana", "orange"];
// let randomValues: [] = ['hello'];

let names: (string | number)[] = ["Raul", "Alice", "Bob", 1];

let temperatures: number[] = [72, 68, 75, 70];
// temperatures.push("string");
let colors: string[] = ["red", "green", "blue"];
// colors.push(false);

let mixedArray: (string | number | boolean)[] = ["hello", 42, true];

let car: { brand: string; year: number; model: string } = {
  brand: "toyota",
  model: "corolla",
  year: 2020,
};

let book = { title: "book", cost: 10 };
let pen = { title: "pen", cost: 10 };
let notebook = { title: "notebook" };

let items: { readonly title: string; cost?: number }[] = [book, pen, notebook];

// items[0].title = "new book";

let bike: { brand: string; year: number } = { brand: "honda", year: 2021 };
let laptop: { brand: string; year: number } = { brand: "dell", year: 2023 };
// let laptop2: { brand: string; year: number } = { brand: "dell" };

let product1 = { name: "laptop", price: 999 };
let product2 = { name: "shorts" };
let products: { name: string; price?: number }[] = [product1, product2];

products.push({ name: "shoes", price: 49 });
