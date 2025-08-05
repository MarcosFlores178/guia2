//Crear estructura de controlador usando un objeto que tiene métodos:
const path = require('path');
const fs = require('fs');

const indexController = {
    //Método para renderizar la vista de inicio
    renderHome: (req, res) => {
        res.render('index', { title: 'Buscador de archivos por extensión' });
    },
    //Método para renderizar la vista de resultados de búsqueda
    renderSearch: (req, res) => {
    try {
        // 1. Obtener parámetros de búsqueda
        const unidad = req.query.unidad;
        const carpeta = req.query.carpeta;
        const subcarpeta = req.query.subcarpeta;
        const extension = '.' + req.query.extension.trim().toLowerCase();
        
        // 2. Construir ruta
        const ruta = path.normalize(path.join(unidad, carpeta, subcarpeta));
        
        // 3. Leer directorio
        const archivos = fs.readdirSync(ruta);
        
        // 4. Filtrar por extensión
        const encontrados = archivos.filter(archivo =>
            path.extname(archivo).toLowerCase().trim() === extension
        );

        // 5. Renderizar resultados
        res.render('searchResult', { 
            encontrados, 
            ruta, 
            error: null, 
            archivos: encontrados.length 
        });
    } catch (error) {
        // Manejo de errores
        res.status(500).send('Error: ' + error.message);
    }
}
};

module.exports = indexController;