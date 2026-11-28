# Portfolio de Lucas Barrios (React + Vite + Firebase)

## 1. Instalar
    npm install
    cp .env.example .env     # completá con los datos de tu proyecto Firebase
    npm run dev

## 2. Configurar Firebase (console.firebase.google.com)
1. Creá un proyecto y agregá una app web: copiá la configuración al archivo `.env`.
2. **Authentication** → Sign-in method → habilitá *Email/contraseña* y creá tu usuario en la pestaña Users. Copiá su **UID**.
3. **Firestore Database** → creá la base y pegá estas reglas (reemplazá TU_UID):

        rules_version = '2';
        service cloud.firestore {
          match /databases/{db}/documents {
            match /projects/{id} {
              allow read: if true;
              allow write: if request.auth != null && request.auth.uid == 'TU_UID';
            }
          }
        }

4. **Storage** → activalo y pegá estas reglas:

        rules_version = '2';
        service firebase.storage {
          match /b/{bucket}/o {
            match /projects/{file} {
              allow read: if true;
              allow write: if request.auth != null && request.auth.uid == 'TU_UID';
            }
          }
        }

## 3. Usarlo
- Tocá **Admin** en la barra, ingresá con tu usuario y aparece el formulario para cargar y eliminar proyectos.
- Poné tu CV en `public/CV-Lucas-Barrios.pdf` (creá la carpeta `public`) para que funcione "Descargar CV".
- Reemplazá los links de LinkedIn y GitHub en `src/App.jsx`.

## 4. Publicar
Subí el repo a GitHub y conectalo con Vercel o Netlify (agregá las variables `VITE_FIREBASE_*` en su panel).


## #admin para entrar 