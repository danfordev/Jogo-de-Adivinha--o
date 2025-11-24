
let numeroSecreto = parseInt( Math.random() *100);
console.log (numeroSecreto);

let tentativas = 10 

function chutar(){

 for(let tentativas = 10; tentativas = 0; tentativas --);
        console.log(tentativas --);

    const palpite = document.getElementById('palpite').value;
     
    if(palpite > 100){ 
     alert('palpite inválido');
   
    }else if(palpite > 0){
    alert('palpite válido');
    }

    if(palpite > numeroSecreto){
     alert('o número é menor');

    }else if(palpite < numeroSecreto){
    alert('o número é maior');
    
    }else if(palpite == numeroSecreto){
    alert('você acertou!');
}

}
