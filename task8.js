var arr = ["Tom", "Sam", "Bob"];

var arrLength = arr.map(function(name) {
    return "<li>" + name + "</li>";
});

console.log(arrLength);
