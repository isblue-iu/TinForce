TINFORCE
Sistema de Gestión para Gimnasios

=========================================
REQUISITOS
=========================================

• Node.js instalado.
• MySQL Server instalado.
• MySQL Workbench instalado.
• Visual Studio Code.

=========================================
INSTALACIÓN DE LA BASE DE DATOS
=========================================

1. Abrir MySQL Workbench.

2. En la barra superior seleccionar:

   Server → Data Import

3. Seleccionar la opción:

   Import from Self-Contained File.

4. Buscar y seleccionar el archivo:

   tinforce.sql

5. Presionar:

   Start Import

El archivo creará automáticamente la base de datos "tinforce" junto con sus tablas y datos de prueba.

=========================================
CONFIGURACIÓN DE LA CONEXIÓN
=========================================

1. Abrir el proyecto en Visual Studio Code.

2. Dirigirse al archivo:

   dataBase/conexionSingleton.js

3. Verificar que la configuración coincida con la instalación de MySQL del equipo:

   host: localhost
   user: root
   password: (contraseña de MySQL)
   database: tinforce
   port: 3306

4. Si el usuario o la contraseña de MySQL son diferentes, modificarlos antes de ejecutar el proyecto.

---------------------------------
EJECUCIÓN DEL PROYECTO
-----------------------------------

1. Abrir una terminal en Visual Studio Code.

2. Ejecutar el siguiente comando para instalar las dependencias:

   npm install

3. Ejecutar el proyecto con:

   npm start

4. Abrir el navegador e ingresar a:

   http://localhost:3000