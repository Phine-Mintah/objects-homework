let student = {
    name: "kofi",
    age: 13,
    grade: 7,
    subjects: ["math", "geometry", "chemistry"],
}

console.log(student.name);
console.log(student.subjects);


// Question 2
let product = {
    name: "bread",
    price: 67,
    stock: 568,
    category: "food",
}

function purchase(quantity){
    if(quantity <= product.stock){
        product.stock -= quantity;
        console.log(quantity + "purchased. Remaining stock: " + product.stock);
    }
    else{
        console.log("Insufficient stock");
    }
}

purchase(250);
purchase(350);


// Question 3
let cars = [
    { brand:"Toyota", model: "Corolla", year: 2025, available:true },
    { brand:"Toyota", model: "CR-V", year: 2025, available:true },
    { brand:"Toyota", model: "Land Crusiser", year: 2025, available:true },

]
   

    function rentCar(modelName) {
        for(let car of cars) {
            if(car.model === modelName && car.available ) {
                car.available = false;
                console.log(modelName + " has been rented.");
                return;
            }
        }
        console.log("car not available for rent.")
    }

    rentCar("Camry")
    rentCar("Camry")