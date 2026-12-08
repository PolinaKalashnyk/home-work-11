function addTwoDays(date) {
    date.setDate(date.getDate() + 2);
    return date;
}

var date = new Date(2026, 11, 8);

console.log(addTwoDays(date));
