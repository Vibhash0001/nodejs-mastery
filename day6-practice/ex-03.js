function start(callback){
    console.log('Program start...');

    callback(finish);
}


function processData(callback){
    console.log('Data processed');

    callback();
}

function finish(){
    console.log('Program finished!');
}


start(processData);