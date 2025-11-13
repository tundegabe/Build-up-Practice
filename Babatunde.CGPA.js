
let input = 3.5
input= Number(input)

if (isNaN(input)) {console.log("invalid input. Please enter number");}
    else if(input >= 5) {console.log("invalid number, Please enter a number between 0 and 5");}
    else if(input >= 4.5) {console.log("Your grade point is First Class");}
    else if(input >= 3.5) {console.log("your grade point is Second Class Upper");}
    else if(input >= 3.0) {console.log("your grade point is Second Class Lower");}
    else if(input >= 2.5) {console.log("your grade point is Third Class");}
    else (input < 2.5) {console.log("your grade point is Third Class");}
