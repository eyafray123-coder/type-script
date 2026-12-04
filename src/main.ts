
interface Vehicule {
    make: string;
    model: string;
    year: number;

    start(): void;
}

class Car implements Vehicule {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Create an instance
const myCar = new Car("BMW", "M4", 2024);

// Call the start method
myCar.start();
