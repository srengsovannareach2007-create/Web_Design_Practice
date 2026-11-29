function challenge2(array) {
    let arrayreverse=[];
    // Your code
  for(let i=0; i<array.length; i++){
    arrayreverse[i]= array[array.length-1-i];
  }
    return arrayreverse;
}

console.log(challenge2([20,16,15,14]));
console.log(challenge2([5,4,3,2,1]));
console.log(challenge2([]));