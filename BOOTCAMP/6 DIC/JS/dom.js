function cambiarImagen(){
    let imagen = document.querySelector('#imagen');
    if (imagen.src.includes('batman.png')) {
        imagen.src="images/hulk.png";
    }else {
        imagen.src="images/batman.png";
    }
}

function cambiarTexto(){
    let titulo = document.querySelector('h1');
    if (titulo.innerHTML=="Titulo"){
        titulo.innerHTML="Otro Titulo";
        titulo.className="texto-verde";
    } else{
        titulo.innerHTML="Titulo";
        titulo.className="texto-rojo";
    }
}