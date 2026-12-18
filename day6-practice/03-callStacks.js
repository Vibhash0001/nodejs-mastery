function first(){
    console.log("First function");
}
function second(){
    first();
    console.log("Second function");
}
function third(){
    second();
    console.log("Third function");
}

third();


// Algorithm
/*
    Step 1: third() enters the stack

    step 2: third() calls the second() and second() goes to stack

    step 3: second() calls the first() and first() goes to stack

    step 4: first() execution finished and it get removed

    step 5: second() execution finished and it get removed

    step 6: third() execution finished and it get removed

    Now the stack is empty

    
*/