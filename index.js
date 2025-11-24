let car = {

    brand: "Toyota",

    model: "Corolla",

    year: 2020,

    color: "blue"

};


car.owner ="Jan";
for (let property in car) {

    console.log(car[property]);

}
// brand model year color
// car[property]
//poniewaz nie znamy nazwy wlaciosci
//4
//dopisze sie do petli