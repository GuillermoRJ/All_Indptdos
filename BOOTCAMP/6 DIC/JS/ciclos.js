function lista(){
    let numero;
    numero=prompt("Hasta que numero imprimo");
    for (i=1; i<=numero; i++){
        alert(i);
    }
}
function password(){
    let correcto="1234";
    let clave;
    do{
        clave=prompt("Dame la contraseña");
        if (clave != correcto){
            alert("intenta de nuevo");
        }
    } while (clave != correcto);
    alert("bienvenido");
}