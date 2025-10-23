
////// 1
document.getElementById("botao1").onclick =
function() {
document.getElementById("titulo").innerText = "título modificado";
};
////// 2

const button2 = document.querySelector("#btn2")

const text1 = document.querySelector("#paragrafo")
button2.addEventListener('click', 
    function(){
        text1.style.color = '#e80170'
    })


////// 3
const button3 = document.querySelector("#btn3")

button3.addEventListener('click',
    function(){
        alert('voce clicou no botao')
    })

////// 4 é igual o primeiro entao pulei

////// 5

const divS = document.getElementById('div-sumir')
const btn5 = document.getElementById('btn5')

