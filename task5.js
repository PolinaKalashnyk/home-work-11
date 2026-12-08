var arr = ["JavaScript", "Python"];

arr.push("Java");

arr[arr.length - 2] = "Kotlin";

var first = arr.shift();

console.log(first);
console.log(arr);

arr.unshift("Basic", "Pascal");

console.log(arr);
