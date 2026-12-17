function calculate(a, b, callback){
    callback(a + b);
}

function result(sum){
    console.log(sum);
}

calculate(30, 20, result);