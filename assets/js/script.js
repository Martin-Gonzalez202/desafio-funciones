/* 2 */
function pintar(pintado, color= 'green'){
    pintado.style.backgroundColor = color;
}
const ele = document.getElementById("ele1");
ele.addEventListener("click", function(){
    pintar(ele,'yellow');
});


    