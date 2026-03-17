function rot13(message){
  let allchars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
  let arrayOfChar =  allchars.split("")
  let ourArary = message.split("")
  let ourOutput = []
  for(let i = 0 ; i < ourArary.length ; i++){
 
        if(ourArary[i] >= 'a' && ourArary[i] <= 'z'){
            for(let j = 0 ; j < arrayOfChar.length ; j++){
              if(ourArary[i] == arrayOfChar[j]){
                console.log( arrayOfChar[j+13])
              }
          }
        
        }else{
          console.log(ourArary[i])
        }
   
      

    
  }
  // return ourOutput
}
console.log(rot13("ergtz2"))