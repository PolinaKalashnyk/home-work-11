var logins = "Login1, LOgin2, login3, loGin4";

var arr = logins.split(",");

for (var i = 0; i < arr.length; i++) {
    arr[i] = arr[i].trim().toLowerCase();
}

console.log(arr);
