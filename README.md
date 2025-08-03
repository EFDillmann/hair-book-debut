# Desafio Frontend - HairBook Credits para Debut

💈Una aplicación web moderna para descubrir y reservar servicios en salones de belleza y barberías. Construida con Next.js, esta plataforma permite a los usuarios gestionar un saldo de créditos virtual para realizar reservas de forma sencilla e intuitiva.

## 🚀 Instrucciones para ejecutar el proyecto:

Puedes levantar este proyecto usando npm, yarn o bun. 

Solo sigue los pasos correspondientes a tu gestor de paquetes preferido.

### Requisitos previos:

* Tener Node.js instalado (se recomienda la versión LTS).
* (Opcional) Tener Bun o Yarn instalados.

1. Clona el repositorio: git clone https://github.com/EFDillmann/hair-book-debut.git
2. cd hair-book-debut
3. Instala las dependencias y ejecuta el proyecto:

<details><summary><b>Opción 1: Usando npm</b></summary># Instalar dependencias
npm install

# Iniciar el servidor de desarrollo

npm run dev
</details><details><summary><b>Opción 2: Usando yarn</b></summary># Instalar dependencias
yarn install

# Iniciar el servidor de desarrollo

yarn dev
</details><details><summary><b>Opción 3: Usando bun</b></summary># Instalar dependencias
bun install

# Iniciar el servidor de desarrollo

bun dev
</details><br>

Una vez iniciado, abre http://localhost:3000 en tu navegador para ver la aplicación en funcionamiento.

## ✅ Funcionalidades completadas

* Visualización de Salones:Pantalla principal que muestra todos los salones disponibles.
* Cada tarjeta de salón incluye: nombre, descripción, tipo de servicio, ubicación y costo en créditos.
* Saldo Inicial: El usuario comienza con un saldo fijo de créditos.
* Reserva de Servicios: Un botón de "Reservar" simula la transacción y descuenta los créditos del saldo del usuario.
* Confirmación Visual: Se utilizan notificaciones (toasts) para confirmar reservas exitosas.
* Manejo de Errores: Se muestra un mensaje de error claro si el usuario no tiene suficientes créditos para la reserva.
* Filtrado y Búsqueda:Filtro de servicios por categoría (ej. “corte de cabello”, “barba”).
* Filtro por ubicación o barra de búsqueda para encontrar salones específicos.
* Paginación: Implementada para manejar listas largas de salones de manera eficiente.
* Cartas de Detalle: El usuario puede ver las cartas de cada salón con información detallada de cada uno.
* Diseño Responsive: La interfaz se adapta correctamente a dispositivos móviles y de escritorio.

## 🛠️ Tecnologías utilizadas

* Framework: Next.js
* Lenguaje: TypeScript
* Estilos: Tailwind CSS
* Notificaciones: React Toastify
* Gestor de Paquetes: Compatible con Bun, npm y Yarn

## 📝 Decisiones de diseño y consideraciones técnicas

* Arquitectura: Se implementó una mini "Screaming Architecture". La estructura de directorios está organizada por funcionalidad o lógica de negocio (ej. /features/salons, /features/booking) en lugar de por tipo de archivo. Esto hace que el código sea más intuitivo y fácil de escalar, ya que la lógica relacionada se mantiene agrupada.
* Simulación de Backend: Para emular un entorno de producción realista, se utilizaron API Routes de Next.js. Estas rutas (/api/*) simulan las llamadas a un servidor, procesan la lógica de negocio (como filtrar salones o validar créditos) y devuelven los datos, imitando el comportamiento de una API REST conectada a una base de datos.
* Tipado Estricto: Se adoptó TypeScript en todo el proyecto para garantizar un tipado fuerte y consistente. Esto mejora la escalabilidad, facilita el mantenimiento y permite la detección temprana de errores durante el desarrollo, en lugar de en tiempo de ejecución.
* Sistema de Diseño: Se eligió Tailwind CSS por su enfoque utility-first, que permite construir interfaces complejas de manera rápida y consistente sin salir del HTML. Además, se configuró para soportar un sistema de temas (ej. Dark Mode y Light Mode), demostrando una toma de decisiones consciente sobre la personalización visual y la experiencia de usuario.