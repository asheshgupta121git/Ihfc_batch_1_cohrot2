let car = {
    //properties
    color: "red",
    brand: "bmw",
    fule : "petrol",

    //methods / functions
    start : function(){
        console.log("car is started");
    },
    horn: function(){
        console.log("blow horn");
    },
    stop:  function(){
        console.log("car is stoped");
    }
}

//properties
console.log(car.color);
console.log(car.brand);
console.log(car.fule);

//methods / functions
car.start();
car.horn();
car.stop();

