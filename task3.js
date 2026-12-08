var arr = [];
var x;

while (true) {
    x = prompt("Введіть рядок");

    if (x == "end") {
        break;
    }

    arr.push(x);
}

var result = [];

for (var i = 0; i < arr.length; i++) {
    if (/\d/.test(arr[i])) {
        result.push("Numbers: " + arr[i]);
    } else {
        result.push("No numbers: " + arr[i]);
    }
}

console.table(result);
