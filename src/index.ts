console.log("Hello");
// compile time vs runtime

// Неявная типизация - implicit typing
let x = 10;

// x = "Ten"; // здесь ошибка

// Эксплицитная типизация - explicit
let y: number = 12;
let isDrunk: boolean = false;
let myName: string = "Alisher";

// Как типизировать массив?
const arr: string[] = ["Apple", "Grapefruit"];

// Как быть, когда нам нужно что-то более гибкое?

// Внутри переменной будет либо число, либо строка
let age: number | string; // UNION type - юнион тип
age = 18;
age = "eighteen";

type Gender = "male" | "female";
let myGender: Gender = "male";
// Как типизировать объект?

// Вариант 1 (основной) Interface

interface User {
  name: string; 
  age: number;
}

const user: User = {
  name: "Fred",
  age: 18,
};

// Вариант 2 (через слово type)
type AppUser = {
  name: string;
  age: number;
};

const john: AppUser = {
  name: "John",
  age: 64,
};

// Типизируем
type Spell = "vengardium leviosa" | "lumus" | "expeliarmus";


const lengthOfString = (str: string):number => str.length


console.log(lengthOfString);