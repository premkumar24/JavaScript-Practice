function mostFrequentChar(str) {
    var alphas = {};
    var maxCount = 0;
    var maxChar = 0;
    for(let i=0;i<str.length;i++){
    //console.log(str.charAt(i))
    alphas[str.charAt(i)] = str.split(str.charAt(i)).length-1
    }
    
    for(let key in alphas){
      //console.log(alphas[key]);
      if(alphas[key] >  maxCount){
        maxCount = alphas[key];
        maxChar = key
      }
    }
    return maxChar;
  }
  
  console.log(mostFrequentChar("javascript")); // Output: "a"
  