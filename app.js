const express = require("express"); // Use la constante express para poder crear el servidor y manejar las rutas
const app = express(); // Definí la aplicación principal 
const PORT = 3000; // use la contante el puerto en 3000 para que el servidor escuche allí


app.use(express.urlencoded({ extended: true })); // use esta funcion para que el servidor pudiera leer lo que se envio desde el formulario
app.use(express.static("public"));  // con esta funcion hice que el servidor mostrara los archivos de la carpeta public (html, css, js)

// use esta funcion para la ruta, para recibir lo que se escribe en el formulario
app.post("/mostrar", (req, res) => {
    const animal = req.body.animal; // use esta constante para guardar en la constante animal lo que se escribió en el formulario
    res.redirect(`/animal.html?animal=${encodeURIComponent(animal)}`); // use esta función para que en la página animal.html le pasé el nombre del animal en la dirección
});


app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`); // use esta función para que el servidor escuchara en el puerto y mostrara el resultado al ingresar el animal en el formuario
});