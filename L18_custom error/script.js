
try {
    // console.log(kisan)    
} 
catch (err) {
    // console.log(err.name);
    // console.log(err.message);
}

const customError = new Error("Hello this is is custom erro : age should be greater than 18")
customError.name = 'age is not valid'

let age = prompt("Enter you age before voting");
try {
    if (age < 18) {
        // throw new Error("");
        throw customError;
    }
    else{
        console.log("Congratulations... you are eligible");
        
    }
} catch (exception) {
    console.log("Name: "+exception.name);
    console.log('Message: '+exception.message);
    
    
}