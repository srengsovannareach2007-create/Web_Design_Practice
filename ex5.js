function countword(text){
    let count=0;
    if(text!=0){
        count++;
    }
        for(let i=0;i<text.length;i++){
            if(text[i]==' '){
                count+=1;}
            }
            return count;
}
console.log(countword("Hello world"));
console.log(countword("this is the best day"));
console.log(countword("a bb ccc ddddddd e"));
console.log(countword("a bb"));
console.log(countword("a"));
console.log(countword(""));