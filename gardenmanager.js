let temperature = 85;
let timeOfDay = "evening";
let soilMoisture = 20;

if (temperature > 80) {
    console.log("watering on");
} else {
    console.log("watering off");
}

if (timeOfDay === "evening" || timeOfDay === "night") {
    console.log("Lights on");
} else {
    console.log("Lights off");
}

while (soilMoisture < 40) {
    soilMoisture += 5;
    console.log(soilMoisture);
}