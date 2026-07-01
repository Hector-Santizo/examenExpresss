const express = require(`express`);
const app = express();
const PORT = 3500;

//Ruta 1
app.get("/", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Evaluacion Express</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          max-width: 800px; 
          margin: 50px auto; 
          padding: 20px;
          background-color: #1a1a2e;
          color: #e0e0e0;
        }
        h1 { color: #00d4ff; }
        a { 
          color: #00d4ff; 
          text-decoration: none; 
          margin-right: 15px;
        }
        a:hover { text-decoration: underline; }
        nav { 
          background: #16213e; 
          padding: 15px; 
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .card {
          background: #16213e;
          padding: 20px;
          border-radius: 8px;
          margin: 10px 0;
          border-left: 4px solid #00d4ff;
        }
      </style>
    </head>
    <body>
      
      <h1>Hector Santizo</h1>
      <p>Esta es mi evaluación de Express.js</p><hr>
      <h3>Menu de navegacion</h3>
        <nav>
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/MisCursos">Mis Cursos</a></li>
          <li><a href="/CursosMiPerfil">Cursos Mi Perfil</a></li>
          <li><a href="/perfilApiDatos">perfil Api Datos</a></li>
          <li><a href="/Api">Api</a></li>
          <li><a href="/Datos">Datos</a></li>
        </ul>
      </nav>
      
    </body>
    </html>
  `);
});
//Ruta2

app.get("/MisCursos", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Cursos</title>
      <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; background: #1a1a2e; color: #e0e0e0; }
        h1 { color: #00d4ff; }
        a { color: #00d4ff; text-decoration: none; margin-right: 15px; }
        nav { background: #16213e; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .service { background: #16213e; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #e94560; }
      </style>
    </head>
    <body>
       <nav>
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/MisCursos">Mis Cursos</a></li>
          <li><a href="/CursosMiPerfil">Cursos Mi Perfil</a></li>
          <li><a href="/perfilApiDatos">perfil Api Datos</a></li>
          <li><a href="/Api">Api</a></li>
          <li><a href="/Datos">Datos</a></li>
        </ul>
      </nav>
      <h1>Mis Cursos</h1>
      <div class="service">
        <h3>Laboratorio II</h3>
        <p>El Mejor Curso</p>
      </div>
      <div class="service">
        <h3>Produccion de Contenidos Digitales</h3>
        <p>Instalacion de redes</p>
      </div>
      <div class="service">
        <h3>Mantenimiento y Reparacion</h3>
        <p>Mantenimineto Preventivo y Correctivo</p>
      </div>
    </body>
    </html>
  `);
});

//Ruta3
app.get("/CursosMiPerfil", (req, res) => {
  res.send(`
    <html>
    <head>
      <title>Mi Pefil</title>
      <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; background: #1a1a2e; color: #e0e0e0; }
        h1 { color: #00d4ff; }
        a { color: #00d4ff; text-decoration: none; margin-right: 15px; }
        nav { background: #16213e; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .member { background: #16213e; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #0f3460; display: flex; align-items: center; gap: 15px; }
        .avatar { font-size: 40px; }
      </style>
    </head>
    <body>
       <nav>
        <ul>
          <li><a href="/">Inicio</a></li>
          <li><a href="/MisCursos">Mis Cursos</a></li>
          <li><a href="/CursosMiPerfil">Cursos Mi Perfil</a></li>
          <li><a href="/perfilApiDatos">perfil Api Datos</a></li>
          <li><a href="/Api">Api</a></li>
          <li><a href="/Datos">Datos</a></li>
        </ul>
      </nav>
      <h1>Mi perfil</h1>
      <div class="member">
        <span class="avatar">HS</span>
        <div>
          <h3>Nombre:</h3>
          <p>Hector Joel Santizo Tucubal</p>
        </div>
      </div>
      <div class="member">
        <span class="avatar">GR</span>
        <div>
          <h3>Grado:</h3>
          <p>Quinto Bachillerato en Computacion</p>
        </div>
      </div>
      <div class="member">
        <span class="avatar">PS</span>
        <div>
          <h3>Pasatiempo:</h3>
          <p>No hacer nada</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

//ruta4
app.get("/Datos", (req, res) => {
  res.json({
    nombre: "Nombre del alumno",
    grado: "5to. Computación",
    establecimiento: "Liceo Tecpán",
    cursoFavorito: "El curso favorito del alumno",
    anio: 2026
  })
})

//ruta 5- pagina no encontrada
app.use((req, res) => {
  res.status(404).send(`
    <html>
    <head>
      <title>404 - No encontrado</title>
      <style>
        body { 
          font-family: Arial; 
          text-align: center; 
          padding: 100px; 
          background: #1a1a2e; 
          color: #e0e0e0; 
        }
        h1 { font-size: 80px; color: #e94560; margin: 0; }
        a { color: #00d4ff; }
      </style>
    </head>
    <body>
      <h1>404</h1>
      <h2>Pagina no encontrada</h2>
      <p>La ruta <code>${req.url}</code> no existe en este servidor.</p>
      <br>
      <a href="/">Volver al inicio</a>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`servidor corriendo en: http://localhost:${PORT}`);
})





/*¿Cuál es la diferencia entre res.send() y res.json()? ¿Cuándo se usa cada uno?
res.send manda el tipo de datos que se le da y res.json convierte los datos a un array

*/ 