function challenge4(array, word) {
    let count=0;
    // Your code
    for(let i=0; i<array.length; i++){
        if(array[i] === word){
            count++;
        }
    }
    return count;
}

console.log(challenge4("hello world", 'o'));
console.log(challenge4("aaa bbb a", 'a'));
console.log(challenge4("abc", 'd'));