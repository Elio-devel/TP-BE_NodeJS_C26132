# TP-BE_NodeJS_C26132
# TechLab - Sistema de Gestión de Productos (CLI)

Este proyecto consiste en una aplicación de consola (CLI) desarrollada en **Node.js** que interactúa con la API de **FakeStore**. Permite realizar operaciones CRUD (Consultar, Crear y Eliminar) sobre un catálogo de productos directamente desde la terminal.

## 🚀 Requisitos previos

- **Node.js** instalado (v18 o superior recomendado).
- Haber ejecutado `npm install` para inicializar el entorno.

## 🛠️ Instalación y Configuración

1. Clona este repositorio.
2. Abre una terminal en la carpeta raíz del proyecto.
3. Asegúrate de que el archivo `package.json` tenga configurado el script de inicio:

   ```json
   "scripts": {
     "start": "node index.js"
   }
   ```

📖 Guía de Uso
El programa utiliza argumentos por línea de comandos mediante process.argv. A continuación, se detallan los comandos disponibles:

1. Consultar todos los productos
Obtiene el listado completo de la API y lo muestra en formato tabla.

`npm run start GET products`

2. Consultar productos con límites (Primeros / Últimos)
Puedes especificar la cantidad de productos que deseas ver.

Nota: Es necesario usar el separador -- para que npm pase correctamente los números negativos a la aplicación.

Para ver los primeros 5 productos:

`npm run start GET products 5`

***Para ver los últimos 5 productos:**
    `npm run start -- GET products -5`

3. Consultar un producto específico por ID
Muestra el detalle de un solo producto en formato de tabla prolija.

`npm run start GET products/15`

4. Crear un producto nuevo (POST)
Envía un nuevo producto a la API. Debes proporcionar: title, price y category.

`npm run start POST products "Remera TechLab" 1500 "Indumentaria"`

5. Eliminar un producto (DELETE)
Simula la eliminación de un producto por su ID.

`npm run start DELETE products/7`

💡 Características Destacadas
Visualización en Tablas: Se implementó console.table con filtros de columnas para asegurar que la información sea legible y no se desmorone en la consola.

Manejo de Asincronía: Uso de async/await y fetch para una comunicación fluida con la API.

Lógica de Segmentación: Implementación de .slice() para permitir al usuario filtrar los resultados desde los argumentos.

***Desarrollado por Elio Cavalieri para la preentrega de Back End Node JS - Comisión: 26132.***
