// // array methods 2

// const fruits = ['apple', 'cherry', 'strawberry', 'orange', 'grape', 'apple', 'ananas']

// // indexOF
// console.log(fruits.indexOf('apple'));

// // lastIndexOf
// console.log(fruits.lastIndexOf('apple'));

// // includes - array ichida malum element bor yoki yoqligini telshiradi (boolean)
// console.log(fruits.includes('orange')); // false

// // find - shartlarni bajaruvchi birnchi elementni qaytaradi 
// console.log(fruits.find(el => el == 'peach'));

// // findIndex - shartni bajaruvchi birinchi elementning indexini qaytaradi (boshidan)
// console.log(fruits.findIndex('strawberry'));

// // findLast - shartni bajaruvchi birinchi elementni qaytaradi (oxiridan)


// // findlastIndex - shartni bajaruvchi birinchi elementning indexini qaytaradi (oxiridan)


// // isArray - array yoki yoqlikini tekshiradi va boolean qiymat deb ataladi
// let arr = () // object
// let num = 10

// console.log(Array.isArray(fruits));

// // forEach - 

// fruits.forEach(el, index, arr) => {
//     console.log(el.toUpperCase());
// }

let num = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

let even = []; // juft
let odd = []; // toq

nums.forEach(e1) => {
    if (el % 2 == 1) {
        odd.push(e1);
    } else {
        even.push(e1);
    }
};

console.log(odd);
console.log(even);


