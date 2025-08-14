const input = require("readline-sync");

function absoluteValueCalculator(number){

    return Math.abs(number);

}

function raiseToPower(base,epx){

    return Math.pow(base,epx);

}

function sqareRootFider(number){

    return Math.sqrt(number);
}

function minMaxFinder(arr){

    return {
        min : Math.min(...arr),
        max : Math.max(...arr)
    };
}

function randomNumberGenerator(min, max){
    
    return Math.floor(Math.random()*(max-min +1)+min);

}

function rounding(number,decimal){
  let n1 = Math.pow(10,decimal);
  return Math.round(n1*number)/n1;
}


let arr = [3, 78, -12,0.5, 27]
console.log(absoluteValueCalculator(-45.67));
console.log(raiseToPower(5,3));
console.log(sqareRootFider(144));
console.log(minMaxFinder(arr));
console.log(randomNumberGenerator(1,50));
console.log(rounding( 23.67891,2));

console.log("Options : ");
console.log("1. Absolute Value\n2. Power\n3. Square Root\n4. Max & Min\n5. Random Int\n6. Round");

let choice = input.question("Enter your choice : ");

if(choice == 1){
    let number = parseInt(input.question("Enter a number : "))
    console.log(absoluteValueCalculator(number));
}else if(choice == 2){
    let inputs = input.question("Enter the base and exponent separated by commas : ");
    let numbers = inputs.split(",").map(Number);
    console.log(raiseToPower(numbers[0],numbers[1]));
}else if(choice == 3){
    let number = input.question("Enter a number : ");
    console.log(sqareRootFider(number));
}else if(choice == 4){
    let arrInput = input.question("Enter an array of numbers : ");
    let arr = arrInput.split(",").map(Number);
    console.log(minMaxFinder(arr));
}else if(choice == 5){
    let inputs = input.question("Enter the lowe limit and upper limit separated by commas : ");
    let numbers = inputs.split(",").map(Number);
    console.log(randomNumberGenerator(numbers[0],numbers[1]));
}else if(choice == 6){
    let number = parseFloat(input.question("Enter a number : "));
    let decimal = parseInt(input.question("Enter number of decimal places: "));

    console.log(rounding(number,decimal));
}else{
    console.log("Wrong Choice!!")
}
