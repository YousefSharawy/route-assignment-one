// * Part 1
// * 1: 
let string = '123';
let number = Number(string);
console.log(number + 7);
console.log("==============================")
// * 2: 
let value = 67;
if (!value) {
    console.log("Invalid");
}
console.log("==============================")
// * 3: 
for (let i = 0; i <= 10; i++) {
    if (i % 2 == 0) {
        continue;
    }
    console.log(i);

}
console.log("==============================")
// * 4: 
var array = [1, 2, 3, 4, 5];
console.log(array.filter((element) => element % 2 == 0));
console.log("==============================")
// * 5: 
var array = [1, 2, 3];
var arrayNoTwo = [4, 5, 6,];
var combinedArray = [...array, ...arrayNoTwo];
console.log(combinedArray);
console.log("==============================")
// * 6: 
var input = 2;
switch (input) {
    case 1:
        console.log("sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid day");
};
console.log("==============================")
// * 7: 
var array = ["a", "ab", "abc"];
console.log(array.map((element) => element.length));
console.log("==============================")
// * 8: 
function checkIfNumberDivisableByThreeAndFive(numberToCheckOn) {
    if (numberToCheckOn % 5 == 0 && numberToCheckOn % 3 == 0) {
        console.log("Divisible by both");
    }
    return;
};
checkIfNumberDivisableByThreeAndFive(15);
console.log("==============================")
// * 9: 
var squareOfNumber = (number) => {
    console.log(number ** 2);
}
squareOfNumber(12);
console.log("==============================")
// * 10: 
function formatString(name, age) {
    console.log(name + " is " + age + " years " + "old.");
}
formatString("Yousef", 21);
console.log("==============================")
// * 11: 
function sum(...numbers) {
    return console.log(numbers.reduce((total, current) => total + current));
}
sum(1, 2, 3, 4, 5);
console.log("==============================")
// * 12: 
function delaySuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success \n========================================");
        }, 3000);
    });
}
delaySuccess().then((message) => console.log(message));
// * 13: 
function findLargestNumber(array) {
    let largest = array[0];
    for (let i = 1; i < array.length; i++) {
        if (largest < array[i]) {
            largest = array[i];
        }
    }
    return largest;
}
console.log(findLargestNumber([1, 3, 7, 2, 4]));
console.log("==============================")
// * 14:
function getKeys(object) {
    return Object.keys(object);
}
console.log(getKeys({ name: "John", age: 30 }));
console.log("==============================")
// * 15:
function splitWords(string) {
    return string.split(" ");
}
console.log(splitWords("The quick brown fox"));
console.log("==========================================================================================")
console.log("B. Part 2: Essay Questions");

// * 1: forEach vs for...of
// ? forEach is an array method that calls a callback once per element. It always
// ? walks the whole array and returns undefined, so it is meant for side effects.
// ? for...of is a loop that works on any iterable (arrays, strings, Maps, Sets).
// ! You cannot break, continue, or return out of a forEach callback, and it does
// ! not wait for await. for...of supports break/continue/return and works with await.
// ? Use forEach for a simple "do something with every item" pass.
// ? Use for...of when you need to stop early, skip items, or await inside the loop.

// * 2: Hoisting and the Temporal Dead Zone
// ? Hoisting: declarations are moved to the top of their scope before the code runs.
// ? var is hoisted and initialised to undefined, so reading it early gives undefined:
// ?     console.log(a); var a = 5;   -> undefined
// ? function declarations are hoisted with their body, so they are callable early.
// ? let and const are hoisted too, but NOT initialised. The gap between the start of
// ? the scope and the declaration line is the Temporal Dead Zone.
// ! Reading a let/const inside the TDZ throws ReferenceError instead of giving undefined:
// !     console.log(b); let b = 5;   -> ReferenceError: Cannot access 'b' before initialization
// ? The TDZ exists to turn silent undefined bugs into loud errors.

// * 3: == vs ===
// ? === is strict equality: it compares value AND type, with no conversion.
// ? == is loose equality: it converts the operands to a common type first, then compares.
// ?     1 === "1"   -> false   (number vs string)
// ?     1 ==  "1"   -> true    ("1" is converted to 1)
// ?     0 ==  false -> true    (false is converted to 0)
// ?     null == undefined -> true, but null === undefined -> false
// ! Always prefer === . The == conversion rules are inconsistent and hide bugs.

// * 4: try-catch and async operations
// ? try runs code that might fail; if anything throws, control jumps to catch, which
// ? receives the error object. finally runs afterwards either way (cleanup).
// ? It matters in async code because a rejected promise behaves like a thrown error:
// ?     try { const data = await fetchUser(); }
// ?     catch (error) { console.log("failed:", error.message); }
// ? Without it, a rejected promise becomes an unhandled rejection and can crash Node.
// ! try-catch only catches an await-ed promise. It will NOT catch a rejection from a
// ! promise you never awaited, and it will NOT catch errors thrown inside setTimeout.
// ? The .then() equivalent of catch is .catch().

// * 5: Type conversion vs type coercion
// ? Both change a value's type. The difference is who asks for it.
// ? Conversion (explicit): you do it on purpose, by calling a function.
// ?     Number("123")   -> 123
// ?     String(45)      -> "45"
// ?     Boolean(0)      -> false
// ? Coercion (implicit): JavaScript does it automatically to make an operation work.
// ?     "5" + 1   -> "51"    (+ with a string concatenates, so 1 becomes "1")
// ?     "5" - 1   -> 4       (- has no string meaning, so "5" becomes 5)
// ?     if ("hello")         ("hello" is coerced to true)
// ! Coercion is the reason "5" + 1 and "5" - 1 give different types. Convert explicitly
// ! with Number() when reading user input, since input always arrives as a string.
