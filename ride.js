let locations = prompt("Enter locations you wish to travel: ");
let distance = parseInt(prompt("Enter distance to travel: "));
let mode = prompt("Enter mode of Transport (Bike, Auto, Car): ")
if(mode=="Bike" || mode=="bike"){
    let price=distance*7;
    document.writeln(`Dear customer your destination is ${locations} with the distance of ${distance}Km with vehicle as ${mode} and your estimatied price to pay: ${price}`);
}
if(mode=="Auto" || mode=="auto"){
    let price=distance*10;
    document.writeln(`Dear customer your destination is ${locations} with the distance of ${distance}Km with vehicle as ${mode} and your estimatied price to pay: ${price}`);
}
if(mode=="Car" || mode=="car"){
    let price=distance*15;
    document.writeln(`Dear customer your destination is ${locations} with the distance of ${distance}Km with vehicle as ${mode} and your estimatied price to pay: ${price}`);
}   