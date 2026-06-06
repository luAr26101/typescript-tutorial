import bcrypt from "bcryptjs";
import { z } from "zod";
import newStudent, { person, sayHello, type Student } from "./actions";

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

//4. Functions params and function return types

function sayHi(name: string) {
  console.log(name.toUpperCase());
}
sayHi("Raul");

function calculateDiscount(price: number): number {
  return price * 0.1;
}

const finalPrice = calculateDiscount(100);

const names1: string[] = ["Raul", "Alice", "Bob"];

function isInArray(name: string): boolean {
  return names1.includes(name);
}

console.log(isInArray("Raul"));

//5. Optional parameters, default parameters and rest parameters

function calculatePrice(price: number, discount?: number): number {
  return price - (discount ?? 0);
}

let priceAfterDiscount = calculatePrice(100, 20);

function calculateScore(initialScore: number, penalty: number = 0): number {
  return initialScore - penalty;
}

let scoreAfterPenalty = calculateScore(100, 20);
let scoreWithoutPenalty = calculateScore(300);

function sum(message: string, ...numbers: number[]): string {
  const doubled = numbers.map((num) => num * 2);
  const total = doubled.reduce((acc, num) => acc + num, 0);

  return `${message}${total}`;
}

let result = sum("The total is: ", 1, 2, 3, 4, 5);
console.log(result);

function logMessage(message: string): void {
  console.log(message);
}

logMessage("Hello, world!");

// Type guards
function processInput(input: string | number) {
  if (typeof input === "number") {
    console.log(input * 2);
  } else if (typeof input === "string") {
    console.log(input.toUpperCase());
  }
}

processInput(5);
processInput("hello");

//6. Objects as parameters and excess property checks

function createEmployee({ id }: { id: number }): {
  id: number;
  isActive: boolean;
} {
  return { id, isActive: id % 2 === 0 };
}

const firstEmployee = createEmployee({ id: 1 });
const secondEmployee = createEmployee({ id: 2 });

console.log(firstEmployee, secondEmployee);

function processData(
  input: string | number,
  config: { reverse: boolean } = { reverse: false }
) {
  if (typeof input === "number") {
    return input * input;
  } else if (typeof input === "string") {
    return config.reverse
      ? input.split("").reverse().join("")
      : input.toUpperCase();
  }
  return input;
}

console.log(processData(3));

//7. Type aliases and intersection types
type User = {
  id: number;
  name: string;
  isActive: boolean;
};

const john: User = {
  id: 1,
  name: "John Doe",
  isActive: true,
};

const susan: User = {
  id: 2,
  name: "Susan Smith",
  isActive: false,
};

function createUser(user: User): User {
  console.log(`Hello ${user.name.toUpperCase()}!`);
  return user;
}

createUser(john);

// #Challenge
/*
- Define the Employee type: Create a type Employee with properties id (number), name (string), and department (string).

- Define the Manager type: Create a type Manager with properties id (number), name (string), and employees (an array of Employee).

- Create a Union Type: Define a type Staff that is a union of Employee and Manager.

- Create the printStaffDetails function: This function should accept a parameter of type Staff. Inside the function, use a type guard to check if the 'employees' property exists in the passed object. If it does, print a message indicating that the person is a manager and the number of employees they manage. If it doesn't, print a message indicating that the person is an employee and the department they belong to.

- Create Employee and Manager objects: Create two Employee objects. One named alice and second named steve. Also create a Manager object named bob who manages alice and steve.

- Test the function: Call the printStaffDetails function with alice and bob as arguments and verify the output.
*/

type Employee = {
  id: number;
  name: string;
  department: string;
};

type Manager = {
  id: number;
  name: string;
  employees: Employee[];
};

type Staff = Employee | Manager;

function printStaffDetails(staff: Staff) {
  if ("employees" in staff) {
    console.log(
      `${staff.name} is a manager who manages ${staff.employees.length} employees.`
    );
  } else {
    console.log(
      `${staff.name} is an employee in the ${staff.department} department.`
    );
  }
}

const alice: Employee = {
  id: 1,
  name: "Alice",
  department: "Engineering",
};

const steve: Employee = {
  id: 2,
  name: "Steve",
  department: "Marketing",
};

const bob: Manager = {
  id: 3,
  name: "Bob",
  employees: [alice, steve],
};

printStaffDetails(alice);
printStaffDetails(bob);

type Book = { id: number; name: string; price: number };
// Intersection type
type DiscountedBook = Book & { discount: number };

const book1: Book = { id: 1, name: "Book One", price: 10 };
const book2: Book = { id: 2, name: "Book Two", price: 15 };

const discoutedBook: DiscountedBook = {
  id: 3,
  name: "Book Three",
  price: 5,
  discount: 50,
};

//8. Interface

interface IBook {
  readonly isbn: number;
  title: string;
  author: string;
  genre?: string;
  // method
  printAuthor(): void;
  printTitle(message: string): string;
}

const deepWork: IBook = {
  isbn: 9781455586691,
  title: "Deep Work",
  author: "Cal Newport",
  genre: "Self-help",
  printAuthor() {
    console.log(`The author of this book is ${this.author}.`);
  },
  printTitle(message: string) {
    return `${message} ${this.title}`;
  },
};

deepWork.printAuthor();
const resultPrintTitle = deepWork.printTitle("The title of this book is:");
console.log(resultPrintTitle);

interface Computer {
  readonly id: number;
  brand: string;
  ram: number;
  upgradeRam(increase: number): number;
  storage?: number;
}

const laptop1: Computer = {
  id: 1,
  brand: "random brand",
  ram: 8,
  upgradeRam(increase: number) {
    this.ram += increase;
    return this.ram;
  },
};

laptop1.storage = 256;
laptop1.upgradeRam(8);
console.log(laptop1);

interface Person {
  name: string;
  getDetails(): string;
}

interface DogOwner {
  dogName: string;
  getDogDetails(): string;
}
// Declareing an interface with the same name to demonstrate declaration merging
interface Person {
  age: number;
}

const person1: Person = {
  name: "Alice",
  age: 30,
  getDetails() {
    return `My name is ${this.name}, age: ${this.age}`;
  },
};

console.log(person1.getDetails());

interface Angajat extends Person {
  employeeId: number;
}

const angajat: Angajat = {
  name: "Raul",
  employeeId: 123,
  age: 40,
  getDetails() {
    return `My name is ${this.name}, I have employee ID: ${this.employeeId}`;
  },
};

// Merging interfaces
interface IManager extends Person, DogOwner {
  managePeople(): void;
}

const manager: IManager = {
  name: "bob",
  age: 45,
  dogName: "Rex",
  getDetails() {
    return `My name is ${this.name}, age: ${this.age}`;
  },
  getDogDetails() {
    return `I have a dog named ${this.dogName}.`;
  },
  managePeople() {
    console.log(`I am managing people as a manager.`);
  },
};

console.log(angajat.getDetails());

interface IPerson {
  name: string;
}

interface IDogOwner extends IPerson {
  dogName: string;
}

interface IManager2 extends Person {
  managePeople(): void;
  delegateTasks(): void;
}

function getEmployee(): IPerson | IDogOwner | IManager2 {
  const random = Math.random();

  if (random < 0.33) {
    return { name: "Alice" };
  } else if (random < 0.66) {
    return { name: "Bob", dogName: "Rex" };
  } else {
    return {
      name: "Charlie",
      managePeople() {
        console.log(`I am managing people as a manager.`);
      },
      delegateTasks() {
        console.log(`I am delegating tasks as a manager.`);
      },
    };
  }
}
const employee: IPerson | IDogOwner | IManager2 = getEmployee();
console.log(employee);

// type predicates

function isManager(
  object: IPerson | IDogOwner | IManager2
): object is IManager2 {
  return "managePeople" in object && "delegateTasks" in object;
}

if (isManager(employee)) {
  employee.delegateTasks();
}

// 9. Tuples
let tPerson: readonly [string, number] = ["Alice", 30];

let susan1: [string, number?] = ["Susan"];

//10. Enums
enum ResponseStatus {
  Success,
  Error,
  Pending,
}

interface ServerResponse {
  result: ResponseStatus;
  data: string[];
}

function getServerResponse(): ServerResponse {
  return {
    result: ResponseStatus.Success,
    data: ["data1", "data2"],
  };
}

const response: ServerResponse = getServerResponse();
console.log(response);

enum UserRole {
  Admin,
  Manager,
  Employee,
}

type NewUser = {
  id: number;
  name: string;
  role: UserRole;
  contact: [string, string];
};

function createNewUser(user: NewUser): NewUser {
  return user;
}

const user1: NewUser = createNewUser({
  id: 1,
  name: "Alice",
  role: UserRole.Admin,
  contact: ["email", "123-456-7890"],
});

console.log(user1);

// 11. Type assertions, type unknown and never types
let someValue: any = "this is a string";

let strLength: number = (someValue as string).length; // type assertion

type Bird = {
  name: string;
};

// Assume we have a JSON string from an API or local file
let birdString = '{"name": "Eagle"}';
let dogString = '{"breed": "Poodle"}';

let birdObject = JSON.parse(birdString);
let dogObject = JSON.parse(dogString);

let bird = birdObject as Bird;
let dog = dogObject as Bird; // This will compile but is incorrect

console.log(dog.name);
console.log(bird.name);

enum Status {
  Pending = "pending",
  Declined = "declined",
}

type User3 = {
  name: string;
  status: Status;
};

// save Status.Pending in the DB as a string
// retrieve string from the DB
const statusValue = "pending";

const user3: User3 = { name: "John", status: statusValue as Status };

// Type assertion is a way to tell the TypeScript compiler that we know the type of a value better than it does. It allows us to override the inferred type and specify a different type for a variable or expression. However, it's important to use type assertions with caution, as they can lead to runtime errors if used incorrectly.

// Type unknow is a safer alternative to any. It represents a value that could be of any type, but unlike any, you cannot perform operations on an unknown type without first performing some type of checking or assertion. This helps prevent runtime errors and encourages safer coding practices.
let unknownValue: unknown;

unknownValue = "Hello, world!";
unknownValue = [1, 2, 3];
unknownValue = 43.4234;

// unknownValue.toFixed(2); // Error: Object is of type 'unknown'.

if (typeof unknownValue === "number") {
  console.log(unknownValue.toFixed(2)); // Now it's safe to call toFixed
}

function runSomeCode() {
  const random = Math.random();
  if (random < 0.5) {
    throw new Error("Random error occurred!");
  } else {
    throw "some error";
  }
}

try {
  runSomeCode();
} catch (error) {
  if (error instanceof Error) {
    console.log("Caught an Error object:", error.message);
  } else {
    console.log("Caught a non-Error value:", error);
  }
}

// Type never represents a value that never occurs. It is often used to indicate that a function will never return or that a variable will never hold a value. For example, a function that always throws an error or an infinite loop would have a return type of never.

// let someValue2: never = 0; // Error: Type '0' is not assignable to type 'never'.

type Theme = "light" | "dark";

function checkTheme(theme: Theme): void {
  if (theme === "light") {
    console.log("Light theme selected");
    return;
  }

  if (theme === "dark") {
    console.log("Dark theme selected");
    return;
  }

  // theme; // This will cause a compile-time error because all possible values of 'theme' have been handled
}

enum Color {
  Red,
  Blue,
  Green,
}

function getColorName(color: Color) {
  switch (color) {
    case Color.Red:
      return "Red";
    case Color.Blue:
      return "Blue";
    case Color.Green:
      return "Green";
    default:
      // at build time
      let unexpectedColor: never = color;
      // at runtime, if we pass a value that is not Red or Blue, we want to throw an error
      throw new Error(`Unhandled color: ${color}`);
  }
}

console.log(getColorName(Color.Red));
console.log(getColorName(Color.Blue));
console.log(getColorName(Color.Green));

//12. ES6 Modules
// It works as soon as we export something from this file, even if it's an empty export
export const name1 = "Raul";
export const raul = "Susan";

sayHello("Raul");
console.log(newStudent);
console.log(person);

const brandNewStudent: Student = {
  name: "John",
  age: 22,
};
console.log(brandNewStudent);

//13. Type guarding
type ValueType = string | number | boolean;

let value: ValueType;
const random = Math.random();
value = random < 0.33 ? "Hello" : random < 0.66 ? 123.456 : true;

function checkValue(value: ValueType): void {
  if (typeof value === "string") {
    console.log(`String value: ${value.toUpperCase()}`);
    return;
  }

  if (typeof value === "number") {
    console.log(`Number value: ${value.toFixed(2)}`);
    return;
  }

  console.log(`boolean value: ${value}`);
}

checkValue(value);

// Equality narrowing
type Dog = { type: "dog"; name: string; bark: () => void };
type Cat = { type: "cat"; name: string; meow: () => void };
type Animal = Dog | Cat;

// function makeSound(animal: Animal) {
//   if (animal.type === "dog") {
//     animal.bark();
//   } else {
//     animal.meow();
//   }
// }

function makeSound(animal: Animal) {
  if ("bark" in animal) {
    animal.bark();
  } else {
    animal.meow();
  }
}

// Truthy and falsy narrowing
function printLength(str: string | null | undefined) {
  if (str) {
    console.log(`Length of the string: ${str.length}`);
  } else {
    console.log("No string provided");
  }
}

printLength("Hello, world!");
printLength("");
printLength(null);
printLength(undefined);

// "instanceof" type guard

// try {
//   throw "some error";
//   // throw new Error("This is an error");
// } catch (error) {
//   if (error instanceof Error) {
//     console.log("Caught an Error object:", error.message);
//   } else {
//     console.log("Caught a non-Error value:", error);
//   }
// }

function checkInput(input: Date | string): string {
  if (input instanceof Date) {
    return `The date is: ${input.toISOString()}`;
  } else {
    return `The string is: ${input.toUpperCase()}`;
  }
}

const year = checkInput(new Date());
const random1 = checkInput("hello");

console.log("year: ", year);
console.log("random1: ", random1);

// Type predicates is a way to create custom type guards in TypeScript. It allows you to define a function that checks if a value is of a specific type and returns a boolean. The return type of the function is a type predicate, which tells the TypeScript compiler about the type of the value when the function returns true. This helps improve type safety and allows for more precise type checking in your code.

type StudentPredicate = {
  name: string;
  study: () => void;
};

type UserPredicate = {
  name: string;
  login: () => void;
};

type PersonPredicate = StudentPredicate | UserPredicate;

const randomPerson = (): PersonPredicate => {
  return Math.random() > 0.5
    ? { name: "john", study: () => console.log("Studying") }
    : { name: "mary", login: () => console.log("Logging in") };
};

// const person23 = randomPerson();
const person23: PersonPredicate = {
  name: "anna",
  login: () => console.log("Studying"),
};

function isStudent(person: PersonPredicate): person is StudentPredicate {
  // return 'study' in person;
  return (person as StudentPredicate).study !== undefined;
}

if (isStudent(person23)) {
  person23.study();
} else {
  person23.login();
}

// Discriminated Unions and exhaustive check using the never type
type IncrementAction = {
  type: "increment";
  amount: number;
  timestamp: number;
  user: string;
};

type DecrementAction = {
  type: "decrement";
  amount: number;
  timestamp: number;
  user: string;
};

type Action = IncrementAction | DecrementAction;

function reducer(state: number, action: Action) {
  switch (action.type) {
    case "increment":
      return state + action.amount;
    case "decrement":
      return state - action.amount;
    default:
      const _unexpectedAction: never = action;
      throw new Error(`Unhandled action type: ${_unexpectedAction}`);
  }
}

const newState = reducer(15, {
  user: "john",
  timestamp: 12,
  amount: 2,
  type: "increment",
});

console.log("--- Generics ---");
// 15. Generics
// let array1: Array<string> = ["Apple", "Banana", "Mango"];
// let array2: Array<number> = [1, 2, 3];
// let array3: Array<boolean> = [true, false, true];

function genericFunction<T>(arg: T): T {
  return arg;
}

const someStringValue = genericFunction<string>("Hello, world!");
console.log(someStringValue);
const someNumberValue = genericFunction<number>(42);
console.log(someNumberValue);

interface GenericInterface<T> {
  value: T;
  getValue: () => T;
}

const genericString: GenericInterface<string> = {
  value: "Hello",
  getValue() {
    return this.value;
  },
};

async function someFun(): Promise<number> {
  return 234;
}

const result23 = await someFun();

function generateStringArray(length: number, value: string): string[] {
  let result: string[] = [];
  result = Array(length).fill(value);
  return result;
}

function createArray<T>(length: number, value: T): Array<T> {
  let result: T[] = [];
  result = Array(length).fill(value);
  return result;
}

console.log(generateStringArray(5, "hello"));
console.log(createArray<number>(5, 42));

function pair<T, U>(param1: T, param2: U): [T, U] {
  return [param1, param2];
}

const result24 = pair<string, number>("age", 30);

function processValue<T extends string>(value: T): T {
  console.log(value);
  return value;
}

processValue("Hello, TypeScript!");

type CarG = {
  brand: string;
  model: string;
};

const carG: CarG = {
  brand: "ford",
  model: "mustang",
};

type ProductG = {
  name: string;
  price: number;
};

const productG: ProductG = {
  name: "shoes",
  price: 1.99,
};

type StudentG = {
  name: string;
  age: number;
};

const studentG: StudentG = {
  name: "peter",
  age: 20,
};

function printName<T extends { name: string }>(input: T): void {
  console.log(input.name);
}

printName(productG);
printName(studentG);

interface StoreData<T = any> {
  data: T[];
}

const storeNumbers: StoreData<number> = {
  data: [1, 2, 3, 4, 5],
};
const randomStuff: StoreData = {
  data: ["string", 42, true],
};

// 16 Fetch data with TypeScript
// Validate data with zod at runtime
const url = "https://www.course-api.com/react-tours-project";

const tourSchema = z.object({
  id: z.string(),
  name: z.string(),
  info: z.string(),
  image: z.string(),
  price: z.string(),
});

type Tour = z.infer<typeof tourSchema>;

async function fetchData(url: string): Promise<Tour[]> {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const rawdata: Tour[] = await response.json();
    const result = tourSchema.array().safeParse(rawdata);
    if (!result.success) {
      throw new Error(`Invalid data ${result.error}`);
    }
    console.log(result);
    return result.data;
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "there was an error...";
    console.log(errorMessage);
    return [];
  }
}

const tours = await fetchData(url);

tours.map((tour) => {
  console.log(tour.name);
});

console.log(tours);

// Typescript declaration files
const salt = bcrypt.genSaltSync(10);
console.log(salt);

// Classes
class BookClass {
  readonly title: string;
  protected author: string;
  private checkedOut = false;

  constructor(title: string, author: string) {
    this.title = title;
    this.author = author;
  }

  public checkOut() {
    this.checkedOut = this.toggleCheckedOutStatus();
  }

  public isCheckedOut() {
    return this.checkedOut;
  }

  private toggleCheckedOutStatus() {
    return !this.checkedOut;
  }
}

const deepWorkBook = new BookClass("Deep Work", "Cal Newport");
// deepWorkBook.checkedOut = true;
// deepWorkBook.title = 'New Title'; // Error: Cannot assign to 'title' because it is a read-only property.

deepWorkBook.checkOut();
console.log(deepWorkBook.isCheckedOut());
deepWorkBook.checkOut();
console.log(deepWorkBook.isCheckedOut());

class BookClass2 {
  private checkedOut: boolean = false;
  constructor(
    public readonly title: string,
    public author: string,
    private someValue: number
  ) {}

  public getSomeValue() {
    return this.someValue;
  }

  get info() {
    return `${this.title} by ${this.author}`;
  }

  private set checkOut(checkedOut: boolean) {
    this.checkedOut = checkedOut;
  }

  get checkOut() {
    return this.checkedOut;
  }

  public get someInfo() {
    this.checkOut = true;
    return `${this.title} by ${this.author}`;
  }
}

const deepWorkBook2 = new BookClass2("Deep Work", "Cal Newport", 2);
console.log(deepWorkBook2.getSomeValue());
console.log(deepWorkBook2.info);
// deepWorkBook2.checkOut = true;
console.log(deepWorkBook2.someInfo);
console.log(deepWorkBook2.checkOut);

interface IPerson2 {
  name: string;
  age: number;
  greet(): void;
}

class PersonClass implements IPerson2 {
  constructor(public name: string, public age: number) {}
  greet(): void {
    console.log(
      `Hello, my name is ${this.name} and I'm ${this.age} years old.`
    );
  }
}

const hipster = new PersonClass("Raul", 40);
hipster.greet();
