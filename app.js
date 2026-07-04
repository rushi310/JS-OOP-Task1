function Circle(radius) {
    this.radius = radius;
}

Circle.prototype.pi = 3.14

Circle.prototype.findArea = function () {
    return this.pi * this.radius * this.radius;
}

let c1 = new Circle(10);
let c2 = new Circle(20);

console.log(c1.radius);
console.log(c2.radius);

console.log(c1.pi);
console.log(c2.pi);

console.log(c1.findArea());
console.log(c2.findArea());