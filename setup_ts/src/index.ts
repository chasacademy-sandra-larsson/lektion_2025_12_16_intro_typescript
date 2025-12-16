
// Ange typer i Typescript

// 1. Typescript härleder typen - infers
let fullName = "Sandra Larsson";

// 2. Sätta en typ explicit 
let num:number = 10;


// Fler typer 
let isGameOver:boolean = true;
let greeting: string = "Hello World";


// Arrayer 
const numbers: number[] = [1, 2, 3];
const fruits: string[] = ["banana", "orange", "pineapple"];
const trueOrFalse: boolean[] = [true, false, false]

// Man kan också skriva en array så här (generisk typ, som vi kommer till senare)
const anotuherfruits: Array<string> = ["banana", "orange", "pineapple"];


// Funktioner 
const addNumbers = (numbers: number[]): number => {
    return numbers.reduce((sum, num) => sum + num, 0)
}
console.log(addNumbers([1,2,3]));


// Funktioner som inte returnerar något, utan bara körs - då använder man keyword "void"

function greet(name:string):void {
    console.log("hi ", name);
}

console.log(greet("Sandra"));

// Hur typar man objekt? 
    // 1. Type aliases (type ..)
    // 2. Interfaces
    // i grunden gör de samma sak, men skiljer sig lite åter när man ska "ärva"

// Type alias 
// type Person = {
//     name: string;
//     age: number;
//     hobby: string;
// }

// Eller använda interface - samma syfte för grundläggande användning, skiljer sen om man vill "extenda" eller inte..
interface Person {
    name: string;
    age: number;
    hobby: string;
    isMarried?: boolean // ? att typen är optional
}

function printPerson(person: Person ): void {
    console.log(`Name: ${person.name}, age: ${person.age}, hobby; ${person.hobby}`)
}

const person = {
    name: "Sandra",
    age: 25,
    hobby: "odling"
}

printPerson(person);

// Union types 

// Använd en pipe! Antingen är phoneNr en sträng eller ett nummer
function callNumber(phoneNr: string | number ) {

        if(typeof phoneNr === "string") {
            console.log("phoneNr as string..")
        } else if(typeof phoneNr === "number")  {
                console.log("phoneNr as number..")
        }

}

type Pet = {
    name: string;
    age: string | number;
}
