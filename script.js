class shape {
    area() {
        console.log("Area is not defined:");
    }
}

class Square extends shape {
    constructor(side) {
        super();
        this.side = side;
    }
    area() {
        return this.side * this.side;
    }
}

class Circle extends shape {
    constructor(radius) {
        super()
        this.radius = radius;
    }

    area() {
        return Math.PI * this.radius ** 2
    }
}

class Rectangle extends shape {
    constructor(length, width) {
        super()
        this.length = length;
        this.width = width;
    }
    area() {
        return this.length * this.width;
    }
}

class Triangle extends shape {
    constructor(length, width, height) {
        super()
        this.length = length;
        this.width = width;
        this.height = height;
    }
    area() {
        return this.length * this.width * this.height
    }
}
const square = new Square(5);
const circle = new Circle(7);
const rectangle = new Rectangle(4, 6);
const triangle = new Triangle(6, 7, 9)
const Shape = new shape();

console.log("Square Area:", square.area());
console.log("Circle Area:", circle.area());
console.log("Rectangle Area:", rectangle.area());
console.log("Triangle Area:", triangle.area());
Shape.area();