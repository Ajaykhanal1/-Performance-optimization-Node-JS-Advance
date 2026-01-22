console.log("Start");
setImmediate(()=>{
    let sum = 0 ;
    for ( let i = 0 ; i<1e9; i++){
        sum+=i;
    }
    console.log("Heavy task done");
});

console.log("End");