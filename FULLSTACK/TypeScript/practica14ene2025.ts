class libro {
    titulo: string;
    autor: string;
    numeroPaginas: number;
    //Atributos de la clase
    constructor (titulo: string, autor: string, numeroPaginas: number) {
        console.log("\nsoy el constructor de la clase Libro")
        this.titulo = titulo;
        this.autor = autor;
        this.numeroPaginas = numeroPaginas;        
    }
    mostrarInfo(): void {
        console.log("\n");
        console.log("Título: "+this.titulo);
        console.log("Autor: "+this.autor);
        console.log("Páginas: "+this.numeroPaginas);
    }// cómo se va a mostrar la información  
    calcularTiempoLectura(paginasPorHora: number): void {
        let tiempo:number = this.numeroPaginas / paginasPorHora;
        console.log("\n");
        console.log("Se estima que leer " + this.titulo + " tomará aproximadamente ");
        console.log( tiempo.toFixed(2) + " horas si lees " + paginasPorHora + " páginas por hora");
    }
} //fin de la clase



//Bloque de prueba
let libro1:libro; //se declara el objeto "libro1" como la clase libro
libro1 = new libro("El Principito","Antoine de Saint-Exupéry", 86); //instancia
libro1.mostrarInfo(); //se llama al método para recopilar la informaciónew

let libro2:libro;
libro2 = new libro("Don Quijote de La Mancha", "Miguel de Cervantes", 328);
libro2.mostrarInfo();

libro1.calcularTiempoLectura(30); //llama al metodo con 30 páginas por hora
libro2.calcularTiempoLectura(15);






