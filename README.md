# Formulario de Registro Web - Práctica Front-End

## 📋 Descripción

Este proyecto es una práctica de desarrollo web front-end que consiste en un formulario de registro implementado con HTML5, CSS3 y JavaScript vanilla. El objetivo es demostrar las habilidades básicas en el desarrollo del lado del cliente.

## 🎯 Objetivos

- Desarrollar interfaces web básicas aplicando estructuras de HTML
- Implementar estilos modernos con CSS
- Aplicar validaciones simples con JavaScript
- Establecer fundamentos del desarrollo del lado del cliente

## 📁 Estructura del Proyecto

```
proyecto/
│
├── index.html          # Estructura HTML5 del formulario
├── style.css           # Estilos CSS con flexbox
├── script.js           # Validaciones JavaScript
└── README.md           # Documentación del proyecto
```

## 🚀 Instalación y Ejecución

### Prerrequisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (opcional, para modificaciones)

### Pasos para ejecutar:

1. **Descargar o clonar el proyecto:**
   ```bash
   git clone [URL-del-repositorio]
   ```

2. **Navegar al directorio del proyecto:**
   ```bash
   cd nombre-del-proyecto
   ```

3. **Abrir el archivo index.html:**
   - **Opción 1:** Doble clic en el archivo `index.html`
   - **Opción 2:** Clic derecho → "Abrir con" → Navegador web
   - **Opción 3:** Desde la terminal/consola:
     ```bash
     # En Windows
     start index.html
     
     # En macOS
     open index.html
     
     # En Linux
     xdg-open index.html
     ```

4. **¡Listo!** El formulario se abrirá en tu navegador web.

## ✨ Funcionalidades

### HTML5 (Sesión 1)
- ✅ Estructura de documento HTML5
- ✅ Formulario de registro con campos:
  - **Nombre:** Campo de texto
  - **Correo:** Campo de email con validación nativa
  - **Contraseña:** Campo de contraseña
- ✅ Semántica correcta y accesibilidad

### CSS3 (Sesión 2)
- ✅ Estilos modernos y atractivos
- ✅ **Flexbox para centrado del formulario**
- ✅ Colores, bordes y tipografía personalizada
- ✅ Efectos hover y transiciones
- ✅ Diseño responsive para móviles
- ✅ Gradientes y sombras modernas

### JavaScript (Sesión 3)
- ✅ **Validación de correo electrónico:**
  - Verificar que no esté vacío
  - Validar formato correcto (usuario@dominio.com)
- ✅ **Validación de contraseña:**
  - Mínimo 8 caracteres obligatorios
- ✅ **Alertas simples con `alert()`**
- ✅ Validación en tiempo real mientras el usuario escribe
- ✅ Prevención del envío de formularios inválidos

## 🎨 Características Adicionales

- **Diseño Responsive:** Adaptable a diferentes tamaños de pantalla
- **Validación Visual:** Colores que cambian según la validez del campo
- **Experiencia de Usuario:** Animaciones suaves y feedback inmediato
- **Código Limpio:** Bien comentado y organizado

## 🔧 Tecnologías Utilizadas

- **HTML5:** Estructura y semántica
- **CSS3:** Estilos, flexbox, transiciones y responsive design
- **JavaScript ES6:** Validaciones y interactividad

## 📱 Compatibilidad

- ✅ Chrome 60+
- ✅ Firefox 55+
- ✅ Safari 12+
- ✅ Edge 79+
- ✅ Dispositivos móviles

## 🧪 Cómo Probar

1. **Abrir el formulario** en el navegador
2. **Intentar enviar vacío:** Verás alertas de validación
3. **Probar correo inválido:** Escribir "correo" sin formato válido
4. **Probar contraseña corta:** Escribir menos de 8 caracteres
5. **Envío exitoso:** Llenar todos los campos correctamente

## 📋 Casos de Prueba

| Campo | Entrada | Resultado Esperado |
|-------|---------|-------------------|
| Correo | vacío | ❌ "El campo de correo no puede estar vacío" |
| Correo | "texto" | ❌ "El formato del correo no es válido" |
| Correo | "user@mail.com" | ✅ Válido |
| Contraseña | "123" | ❌ "La contraseña debe tener al menos 8 caracteres" |
| Contraseña | "12345678" | ✅ Válido |
| Formulario completo | Datos válidos | ✅ "¡Registro exitoso!" |

## 👥 Desarrollo

**Práctica realizada para:**
- Asignatura: Desarrollo Web
- Unidad 1: Lenguaje del lado del cliente - Front End
- Modalidad: Grupal (5 personas)

## 📄 Licencia

Este proyecto es con fines educativos para la práctica de desarrollo web front-end.

---
**Nota:** Este proyecto cumple con todos los requerimientos especificados en la guía de práctica de la Unidad 1.