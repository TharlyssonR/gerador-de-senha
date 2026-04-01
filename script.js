const tamanhoInput = document.querySelector(".tamanho");
const botaoGerar = document.querySelector(".gerar");
const resultado= document.querySelector(".resultado");
const botaoCopiar = document.querySelector(".copiar");

const caracteres = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&";

botaoGerar.addEventListener("click", function(){
    let tamanho = tamanhoInput.value;

    let senha = "";

    for(let i = 0; i < tamanho; i++){
        let numeroAleatorio = Math.floor(Math.random() * caracteres.length);

        senha += caracteres[numeroAleatorio];


    }
    resultado.textContent= senha;
});

botaoCopiar.addEventListener("click", function(){
    navigator.clipboard.writeText(resultado.textContent);

    alert("Senha copiada!")
})