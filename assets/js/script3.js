
const cuadrado1 = document.getElementById("key");
document.addEventListener('keydown', function (event) {
    if (event.key === 'a') {
        cuadrado1.style.backgroundColor= 'rgb(252, 0, 176)';
    } else if (event.key === 's') {
        cuadrado1.style.backgroundColor= 'orange';
    } else if (event.key === 'd') {
        cuadrado1.style.backgroundColor= 'cyan';
    }
})

const cuadrado2 = document.getElementById("key2");
document.addEventListener('keydown', function (event) {
    if (event.key === 'q') {
        cuadrado2.style.backgroundColor= 'purple';
    } else if (event.key === 'w') {
        cuadrado2.style.backgroundColor= 'grey';
    } else if (event.key === 'e') {
        cuadrado2.style.backgroundColor= 'brown';
    }
}) 



    