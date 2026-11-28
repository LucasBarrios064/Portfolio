# Portfolio de Lucas Barrios

Mi portfolio personal como desarrollador de software. Es una aplicación de una sola página hecha con **React** y **Firebase**, con un panel de administrador desde el que cargo y elimino mis proyectos sin tocar el código.

🔗 **Demo:** [https://portfolio-lucas-barrios.vercel.app/]

## Funcionalidades

- Presentación, servicios, trayectoria, tecnologías agrupadas por área y contacto.
- Proyectos guardados en una base de datos: se actualizan en tiempo real, sin recargar la página.
- **Panel de administrador** con inicio de sesión: alta de proyectos (título, descripción, tecnologías, enlaces e imagen) y baja con un clic.
- Tema oscuro y claro, con un botón para alternar.
- Diseño responsivo, pensado para celular, tablet y computadora.
- Íconos de las tecnologías que se muestran solos según el nombre que se cargue en cada proyecto.

## Tecnologías

- **React 18** con **Vite**
- **Firebase Authentication** (correo y contraseña)
- **Cloud Firestore** como base de datos
- **CSS** con variables, sin frameworks
- **react-icons** para los íconos
- **Vercel** para el despliegue, con integración continua desde GitHub

## Cómo funciona

```
Visitante o administrador → React (navegador) → Firebase Authentication  (¿quién es?)
                                              → Cloud Firestore          (proyectos)
```

- La página lee la colección `projects` de Firestore con una escucha en tiempo real (`onSnapshot`).
- Cuando inicio sesión, aparecen el formulario de alta y los botones de eliminar.
- Las **reglas de seguridad de Firestore** son las que garantizan que solo mi usuario pueda escribir. Mostrar u ocultar botones en pantalla es solo apariencia.
- El acceso al login está en la dirección `/#admin`, que no está enlazada en la página.

### Decisión técnica: imágenes sin Storage

El plan gratuito de Firebase (Spark) no incluye Firebase Storage. Por eso cada imagen se achica en el navegador (máximo 900 px, JPG) y se guarda como texto base64 dentro del propio documento del proyecto en Firestore, que admite hasta 1 MiB.

## Estructura

```
src/
├── main.jsx      # arranque de React
├── App.jsx       # componentes y lógica de la página
├── firebase.js   # conexión con Firebase
└── styles.css    # estilos y tema claro y oscuro
public/           # foto y CV
index.html
```

- El archivo `.env` no se sube al repositorio (está en `.gitignore`).
- La clave de API de una app web de Firebase no es un secreto: está pensada para ir en el navegador. La protección de los datos está en las reglas de Firestore.

## Autor

**Lucas Barrios**: Técnico Superior en Desarrollo de Software
[GitHub](https://github.com/LucasBarrios064) · [LinkedIn](https://www.linkedin.com/in/TU-USUARIO) · lucasbarrios081@gmail.com
