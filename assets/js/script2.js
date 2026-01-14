/* 3.2 */
function pintarNegro(square){
    square.style.backgroundColor = 'black';
}
const cuadrado1 = document.getElementById("div-1");
cuadrado1.addEventListener("click",function(){
    pintarNegro(cuadrado1);
})
const cuadrado2 = document.getElementById("div-2");
cuadrado2.addEventListener("click",function(){
    pintarNegro(cuadrado2);
})
const cuadrado3 = document.getElementById("div-3");
cuadrado3.addEventListener("click",function(){
    pintarNegro(cuadrado3);
})
const cuadrado4 = document.getElementById("div-4");
cuadrado4.addEventListener("click",function(){
    pintarNegro(cuadrado4);
})