// Clase del sistema de recomendación

class SistemaRecomendacion {

    recomendar(usuario){

        if(usuario.compra === "videojuegos"){
            return "Recomendación: accesorios gamer";
        }

        if(usuario.compra === "libros ciencia ficcion"){
            return "Recomendación: películas de ciencia ficción";
        }

        if(usuario.compra === "peliculas accion"){
            return "Recomendación: series de acción";
        }

        if(usuario.compra === "tecnologia"){
            return "Recomendación: accesorios tecnológicos";
        }

        if(usuario.historial === 0){
            return "Recomendación: productos populares";
        }

        return "No hay recomendación disponible";
    }

}


// Pruebas del algoritmo

const sistema = new SistemaRecomendacion();

let usuario1 = {compra:"videojuegos", historial:5};
let usuario2 = {compra:"libros ciencia ficcion", historial:3};
let usuario3 = {compra:"", historial:0};

console.log(sistema.recomendar(usuario1));
console.log(sistema.recomendar(usuario2));
console.log(sistema.recomendar(usuario3));