// 1. Basic for Loop
console.log("1. Numbers from 1 to 5:");
for (let i = 1; i <= 5; i++) {
    console.log(i);
}


// 2. Counting Down
console.log("2. Countdown from 10 to 0:");
for (let i = 10; i >= 0; i--) {
    console.log(i);
}


// 3. Looping over Array
console.log("3. Looping through fruits:");
const fruits = ["Apple", "Banana", "Cherry"];

for (let i = 0; i < fruits.length; i++) {
    console.log(fruits[i]);
}


// 4. Basic while Loop
console.log("4. While loop countdown:");
let countdown = 5;

while (countdown >= 0) {
    console.log(countdown);
    countdown--; // Important to avoid infinite loop
}


// 5. Infinite Loop Avoidance
console.log("5. Infinite Loop Explanation:");
console.log("If you forget countdown--, the loop runs forever (infinite loop).");


// 6. do...while Loop
console.log("6. do...while example:");
let condition = 10;

do {
    console.log(condition);
} while (condition < 10);


// 7. forEach on Array
console.log("7. forEach with index:");
fruits.forEach(function(fruit, index) {
    console.log(index + ": " + fruit);
});


// 8. Using break
console.log("8. Break at 7:");
for (let i = 1; i <= 10; i++) {
    if (i === 7) {
        break;
    }
    console.log(i);
}


// 9. Using continue
console.log("9. Skip number 5:");
for (let i = 1; i <= 10; i++) {
    if (i === 5) {
        continue;
    }
    console.log(i);
}


// 10. Even Numbers using Modulus
console.log("10. Even numbers from 1 to 20:");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i + " is even");
    }
}