import http  from 'http' ;
import url  from 'url' ;
import encontrarMayor  from './utlis/encontrarMayor.js' ;

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true); // true => parsea querystring a objeto
  const pathname = parsedUrl.pathname;
  const query = parsedUrl.query;

  

  if (req.method === 'GET' && pathname === '/mayor') {
    if (!query.numeros) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: 'El parámetro "numeros" es obligatorio.' }));
      return;
    }

    const numerosArray = query.numeros.split(',');

    try {
      const resultado = encontrarMayor(numerosArray);
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(resultado));
    } catch (error) {
      res.status(500).json({ error: 'Internal Server Error' });
    }

  } else {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Ruta no encontrada' }));
  }
});

server.listen(3000, () => {
  console.log('Servidor escuchando en http://localhost:3000');
});
