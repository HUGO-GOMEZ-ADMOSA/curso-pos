1. BASE DE DATOS  (abrir antes Docker Desktop)
docker start pos-db

2. BACKEND  (terminal 1)
cd C:\Projects\POS
dotnet run --project src/POS.Api

3. FRONTEND  (terminal 2)
cd C:\Projects\POS\pos-web
ng.cmd serve -o

DIRECCIONES
Backend:   http://localhost:5209/swagger
Frontend:  http://localhost:4200

APAGAR
Ctrl + C en cada terminal
docker stop pos-db


# Sistema de Punto de Venta (POS)

Proyecto de aprendizaje en el que desarrollo la API de un sistema de punto de venta: productos, clientes, proveedores, compras y ventas.

Sigo un curso en video hecho originalmente con .NET 6 y Visual Studio, y lo adapto a herramientas actuales: .NET 11, Visual Studio Code y SQL Server 2025 en Docker.

## Tecnologías

- .NET 11 y ASP.NET Core Web API
- Entity Framework Core 11
- SQL Server 2025 en Docker
- Visual Studio Code y SQL Server Management Studio
- Git y GitHub

## Arquitectura

| Proyecto | Responsabilidad |
|---|---|
| `POS.Api` | Recibe las peticiones y devuelve las respuestas |
| `POS.Application` | Reglas del negocio y validaciones |
| `POS.Domain` | Entidades del sistema |
| `POS.Infrastructure` | Acceso a la base de datos |
| `POS.Utilities` | Recursos compartidos |
| `POS.Test` | Pruebas |

## Avance del curso

### Video 1: Base de datos y arquitectura

Creé la base de datos `POS`, con 20 tablas y 24 relaciones, y organicé la solución en 6 proyectos, cada uno con una responsabilidad. Además, llevé la base de datos a un contenedor de Docker.

### Video 2: Paquetes y scaffolding

Instalé los paquetes de cada capa y configuré las referencias entre los proyectos. Después generé las 20 entidades a partir de la base de datos con Entity Framework Core.

### Video 3: Organización del contexto y conexión

Separé la configuración de cada entidad en su propio archivo y conecté la API con SQL Server. La cadena de conexión se guarda con User Secrets, por lo que no hay contraseñas en el repositorio.

### Video 4: Patrón repositorio y unidad de trabajo

Creé una clase para pedir los datos por páginas, con un máximo de 50 registros, y un repositorio genérico que los ordena y pagina. A partir de él hice el repositorio de categorías y una unidad de trabajo que reúne los repositorios y guarda los cambios en una sola operación.

### Video 5: Filtros y contrato del repositorio de categorías

Registré la unidad de trabajo en la inyección de dependencias y creé las clases base para recibir filtros y devolver respuestas paginadas. También definí las seis operaciones del repositorio de categorías: listar, listar para selección, buscar por identificador, registrar, editar y eliminar. Su implementación queda pendiente.

### Video 6: Operaciones del repositorio de categorías

Programé las seis operaciones de categorías: registrar, buscar por identificador, listar para selección, editar, eliminar y listar con filtros, orden y paginación. La eliminación es lógica: el registro se marca con usuario y fecha, y se conserva en la base de datos. Comprobé el registro, el listado, la búsqueda por nombre y la eliminación contra SQL Server.

### Video 7: DTOs y validación

Creé las clases que definen qué datos recibe y qué datos devuelve la API para las categorías, sin exponer la información interna. También agregué la validación con FluentValidation: el nombre es obligatorio y admite hasta 100 caracteres.

### Video 8: Respuesta común y contrato de la capa de aplicación

Centralicé los mensajes del sistema en una sola clase y creé una respuesta común que indica si la operación tuvo éxito, los datos, el mensaje y los errores de validación. También definí las seis operaciones de categorías en la capa de aplicación y su clase de servicio, cuya implementación queda pendiente.

### Video 9: Módulo de categorías funcionando

Completé el primer módulo del sistema, de principio a fin. Ahora se pueden registrar, consultar, editar y eliminar categorías desde la API.

Qué hice:

- **Servicio de categorías:** valida los datos, llama al repositorio y devuelve siempre el mismo formato de respuesta.
- **AutoMapper:** convierte los datos entre las entidades y los DTOs, para no exponer la información interna.
- **Controlador:** publica las seis operaciones de categorías en la API.
- **Swagger:** permite ver y probar la API desde el navegador.

Mejoras respecto al curso:

- Al editar también se validan los datos y se comprueba que la categoría exista.
- Las categorías eliminadas ya no se pueden consultar ni editar.

Comprobé en Swagger el registro, la validación, los listados, la consulta y la edición, además del aviso al intentar eliminar una categoría que ya no existe.

### Video 10: Pruebas de la API con Postman

Creé una colección en Postman y probé las seis operaciones de categorías con datos reales.

Qué comprobé:

- Paginación y orden, ascendente y descendente.
- Filtros por nombre, descripción, estado y rango de fechas, solos y combinados.
- El ciclo completo de una categoría: registro, edición y eliminación lógica, con sus fechas de auditoría en SQL Server.

Mejora respecto al curso: la API fallaba al pedir la página 0 y permitía superar el límite de registros por página. Ahora corrige esos valores automáticamente.

### Videos 11 y 12: Repositorio genérico

En estos videos reorganicé el código para no repetir las mismas operaciones en cada tabla.

- Creé la clase `BaseEntity`, que reúne los datos comunes: el identificador, la auditoría y el estado.
- Hice que `Category` heredara de `BaseEntity` y configuré Entity Framework para que `Id` corresponda a la columna `CategoryId`, sin modificar la base de datos.
- Completé el repositorio genérico con las operaciones de listar, buscar, registrar, editar y eliminar de forma lógica.
- Reduje el repositorio de categorías a su única operación particular: el listado con filtros.
- Comprobé en Postman, el navegador y SQL Server que todas las funciones siguen trabajando correctamente.

Con esta estructura, las próximas tablas podrán reutilizar las operaciones básicas sin volver a escribirlas.

## Cómo ejecutarlo

Requisitos: SDK de .NET 11 y una base de datos SQL Server llamada `POS` con las tablas del curso. El script de la base de datos no está incluido.

1. Guardar la cadena de conexión:

   ```
   dotnet user-secrets set "ConnectionStrings:POSConnection" "<cadena de conexión>" --project src/POS.Api
   ```

2. Iniciar la API:

   ```
   dotnet run --project src/POS.Api
   ```

## Estado

En desarrollo. Videos 1 al 12 terminados.

### Video 13: Pruebas de integración

Agregué las primeras pruebas automáticas del proyecto con MSTest. Encienden la API en memoria y comprueban el registro de categorías sin usar Postman.

Qué comprueban:

- Al registrar una categoría sin nombre, el sistema devuelve el mensaje de validación.
- Al registrar una categoría correcta, el sistema confirma que se guardó.

Mejoras respecto al curso:

- Las pruebas usan la conexión guardada en User Secrets, sin copiarla en otro archivo.
- La prueba de registro elimina la categoría que crea, para no dejar datos de prueba en la base.

Se ejecutan con `dotnet test` y necesitan que la base de datos esté encendida.

### Video 14: CORS e inicio de la página web

Empecé la parte visual del sistema y la preparé para conectarse con la API.

- Configuré CORS en la API para permitir únicamente a la página web local.
- Creé la página con Angular 22, con menú lateral, barra superior, pie de página y la pantalla de Estadísticas.
- Agregué una prueba que comprueba que el menú muestre la opción de Estadísticas.

Diferencia respecto al curso: el instructor parte de una plantilla ya hecha. Yo construí la página desde cero, con una versión actual de Angular.

Para encenderla, desde la carpeta `pos-web`:

1. Instalar las dependencias con `npm install`.
2. Iniciar la página con `ng serve` y abrir `http://localhost:4200`.

### Video 15: Conexión de la página con la API

Conecté la página web con la API. La pantalla de Categorías muestra los datos reales de SQL Server.

- Creé un servicio que pide las categorías a la API.
- Creé un servicio de avisos con SweetAlert2 para mostrar mensajes de éxito, advertencia y error.
- Definí la forma de los datos que se envían y se reciben.
- Agregué la pantalla de Categorías al menú, con nombre, descripción, fecha y estado.

Diferencia respecto al curso: en el video la pantalla queda vacía. Yo agregué la tabla para comprobar la conexión de principio a fin.

### Video 16: Listado y paginación de categorías

La pantalla de Categorías ahora pide los datos por páginas y permite ordenarlos.

- Creé una tabla reutilizable con Angular Material, que recibe las columnas, los datos y los botones de cada pantalla.
- Conecté la paginación y el orden con la API, para traer solo los registros que se muestran.
- Definí las columnas de Categorías en un archivo de configuración.
- Agregué los botones Editar y Eliminar. Por ahora muestran un aviso; su función queda pendiente.

Diferencia respecto al curso: el instructor usa la tabla de una plantilla. Yo construí la mía, para usarla también en los próximos módulos.

### Video 17: Filtro por estado

Agregué un filtro para ver todas las categorías, solo las activas o solo las inactivas.

- Creé un menú de filtros reutilizable para otras pantallas.
- Conecté el filtro con la API, que ya aceptaba el estado como parámetro.
- Al cambiar de filtro, la tabla regresa a la primera página para no mostrar una página vacía.
- Comprobé que el filtro funciona junto con el orden y la paginación.


### Video 18: Búsqueda de categorías

Agregué un buscador para encontrar categorías por nombre o por descripción.

- Creé una caja de búsqueda reutilizable, que revisa el texto antes de enviarlo.
- Conecté la búsqueda con los filtros que la API ya tenía.
- Comprobé que la búsqueda funciona junto con el filtro por estado.

Mejora respecto al curso: la búsqueda encuentra los resultados aunque se escriban sin tildes.

### Video 19: Filtro por rango de fechas

Agregué un filtro para ver las categorías creadas entre dos fechas.

- Creé una ventana emergente reutilizable para elegir la fecha inicial y la final.
- La ventana revisa que estén las dos fechas y que no estén invertidas.
- El botón muestra el rango elegido, y el filtro se puede quitar desde la misma ventana.
- Comprobé que el último día del rango se incluye completo.

## Video 20: Registro de categorías desde la página

### Qué hice
Agregué un botón **Agregar** en la pantalla de categorías, que abre una ventana con un formulario para ingresar el nombre, la descripción y el estado. Al guardar, la página envía los datos a la API, la categoría se registra en la base de datos y la tabla se actualiza automáticamente.

### Qué aprendí
- A crear formularios reactivos en Angular y a validar los datos antes de enviarlos.
- A abrir una ventana con MatDialog y a recibir su respuesta al cerrarse.
- A enviar información desde la página hacia la API mediante una petición POST.

### Qué mejoré respecto al curso
- El nombre no admite solo espacios en blanco y tiene un máximo de 100 caracteres.
- El botón Guardar se bloquea mientras se espera la respuesta, para evitar registros duplicados por varios clics.
- Se muestra un mensaje claro cuando no hay conexión con la API o la base de datos.

## Video 21: Edición y eliminación de categorías

### Qué hice
Conecté los botones **Editar** y **Eliminar** de la tabla de categorías. Para editar, reutilicé la ventana del registro, que ahora consulta la categoría en la API y muestra sus datos. Para eliminar, la página solicita una confirmación antes de realizar la acción. Con esto, la pantalla permite consultar, registrar, editar y eliminar categorías.

### Qué aprendí
- A reutilizar un mismo formulario para registrar y editar, según los datos que recibe la ventana.
- A enviar peticiones GET y PUT desde Angular hacia la API.
- A esperar la respuesta del usuario con async y await antes de continuar.
- Que en un borrado lógico el registro no se elimina de la base de datos, sino que se guarda la fecha de su eliminación.

### Qué mejoré respecto al curso
- El mensaje de confirmación ya no indica que el borrado es permanente, porque el registro se conserva en la base de datos.
- La confirmación quedó en un servicio compartido, para reutilizarla en otras pantallas.
- Al eliminar el único registro de la última página, la tabla regresa a la página anterior.


## Video 22: Registro de usuarios y autenticación con JWT

### Qué hice
Agregué a la API el registro de usuarios y la generación de un token JWT. La contraseña se guarda protegida con BCrypt, y el token se entrega únicamente cuando el usuario está activo y sus credenciales son correctas. Para que funcione, se debe configurar la clave `Jwt:Secret` en los User Secrets y permitir valores nulos en la columna `AuditDeleteDate` de la tabla `Users`.

### Qué aprendí
- A guardar contraseñas de forma segura, sin que puedan leerse en la base de datos.
- Qué es un token JWT, qué información contiene y por qué su firma impide que sea modificado.

### Qué mejoré respecto al curso
- La clave secreta se guarda en los User Secrets y no en el código, porque el repositorio es público.
- Se validan los datos del usuario y se rechazan los nombres repetidos y los usuarios inactivos.
- Un inicio de sesión incorrecto siempre devuelve un mensaje, sin revelar cuál de los datos es el equivocado.

## Video 23: Protección de la API con Authorize

### Qué hice
Configuré la API para que exija un token JWT válido en todas las operaciones de categorías. Sin token, o con uno vencido o alterado, la API responde 401. También agregué a Swagger el botón Authorize para realizar pruebas con el token. La página web volverá a mostrar las categorías cuando tenga su inicio de sesión.

### Qué aprendí
- A validar el emisor, el destinatario, la vigencia y la firma de un token.
- La diferencia entre autenticación, que identifica al usuario, y autorización, que decide si puede acceder.
- A enviar el token desde Postman y Swagger con el esquema Bearer.

### Qué mejoré respecto al curso
- Swagger muestra el candado únicamente en las operaciones que exigen el token.
- Usé el generador de documentación incluido en .NET 11.
