import http from "http";
import { invertirCadena, esPalindromo } from "./utils/invertir.js";

const port = 3000;

const server = http.createServer((req, res) => {
  // TODO : Manejar las rutas y peticiones
  if (req.url === "/favicon.ico") {
    res.writeHead(204); // Sin contenido
    return res.end();
  }

  // Middleware manual
  function parseQuery(req, res, next) {
    // Parsea la URL de la solicitud
    const url = new URL(req.url, `http://${req.headers.host}`);
    req.query = Object.fromEntries(url.searchParams.entries());
    req.pathname = url.pathname;
    next();
  }
  parseQuery(req, res, () => {
    const { pathname, method, query } = req;

    //Ruta vacía
    if (pathname === "/" && method === "GET") {
      return res.end('RETO 3: Ingresa "/invertir" o "/palindromo" en la URL');
    }
    
    //Ruta para invertir palabra
    if (pathname === "/invertir" && method === "GET") {
      if (query.texto) {
        return res.end(invertirCadena(query.texto))
      }else{
    return res.end("Reto 3: Ingresa la palabra a invertir en la URL");
    }
    }

    //Ruta para saber si es palindromo 
    if (pathname === "/palindromo" && method === "GET") {
      if (query.texto) {
        return res.end(esPalindromo(query.texto))
      }else{
    return res.end("Reto 3: Ingresa la palabra a invertir en la URL");
    }
    }

    //Ruta no válida "Error 404"
    res.statusCode = 404;
    res.end("Error404: No se encontró la ruta");
  });
});

// TODO : Escuchar en el puerto 3000
server.listen(port, () => {
  console.log(`Escuchando al servidor desde el puerto ${port}`);
});
