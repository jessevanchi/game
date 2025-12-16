//generate a random number between 1 and 10
let randomNumber = Math.floor(Math.random()*10)+1;

function check(){
    let userg=Number(document.getElementById("guess").value);

    if(userg < 1|| userg >10 || isNaN(userg)){
       document.getElementById("message").style.color='red'; 
       document.getElementById("message").textContent=
       "Enter a number Between 1 AND 10!";
    }
    else if(userg < randomNumber){
         document.getElementById("message").textContent=
         "Too Low! Try again"
    }
      else if(userg > randomNumber){
         document.getElementById("message").textContent=
         "Too high! Try again"
    }
      else{
        document.getElementById("message").style.color='green'; 
         document.getElementById("message").textContent=
         "🎉correct! you guessed the number!";
    }
}