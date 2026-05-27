# Sistema Interactivo de Validaciones

Este script (`sistema_interactivo.js`) contiene un ejercicio básico de lógica de programación en JavaScript enfocado en la validación de la entrada de usuario en el navegador web.

## 🎯 Objetivos del Script
1. **Interacción con el Usuario**: Captura de datos en tiempo real mediante la función nativa `prompt()` del navegador.
2. **Manejo de Respuestas Visuales**: Despliegue de mensajes al usuario utilizando la función `alert()`.
3. **Conversión de Tipos de Datos (Casting)**: Transformación del texto plano (String) recibido por el `prompt` a formato Numérico (`Number`).
4. **Lógica Condicional (If/Else)**:
   - Verificación de si el valor introducido es efectivamente un número válido mediante la función `isNaN()`.
   - Evaluación condicional básica (saber si un número es par o impar usando el operador módulo `%`).

## 🚀 Cómo ejecutarlo
Debido a que este script hace uso de funciones exclusivas del objeto `window` del navegador (`prompt` y `alert`), **no debe ejecutarse desde la terminal (Node.js)**. 

Para probarlo:
1. Crea un archivo `index.html` simple.
2. Enlaza este script antes del cierre de la etiqueta `<body>`:
   ```html
   <script src="sistema_interactivo.js"></script>
   ```
3. Abre el archivo HTML en tu navegador y aparecerá la ventana emergente solicitando el número.
