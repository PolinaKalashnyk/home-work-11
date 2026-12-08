function Rectangle(x1, y1, x2, y2) {
    this.x1 = x1;
    this.y1 = y1;
    this.x2 = x2;
    this.y2 = y2;

    this.toString = function() {
        return "Прямокутник: x1 = " + this.x1 + ", y1 = " + this.y1 +
            ", x2 = " + this.x2 + ", y2 = " + this.y2;
    };

    this.valueOf = function() {
        let a = Math.abs(this.x2 - this.x1);
        let b = Math.abs(this.y2 - this.y1);

        return 2 * (a + b);
    };
}

let rect = new Rectangle(2, 8, 7, 3);

console.log(rect.toString());
console.log(rect.valueOf());
