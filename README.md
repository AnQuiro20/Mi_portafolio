<div align="center">

# Andrés Quirós — Portafolio

### Estudiante de Ingeniería en Computación, Tecnológico de Costa Rica

![Next.js](https://img.shields.io/badge/Next.js_16-000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![CI](https://github.com/AnQuiro20/Mi_portafolio/actions/workflows/deploy.yml/badge.svg)

[Ver el portafolio](https://anquiro20.github.io/Mi_portafolio/) · Disponible en español, English, Português y 한국어

</div>

Portafolio personal con mis proyectos, habilidades técnicas y certificaciones. Cada dato técnico de los
proyectos está verificado contra el código de su repositorio.

## Características

- Sitio estático generado con Next.js (App Router) y publicado en GitHub Pages.
- Cuatro idiomas con rutas propias (`/es/`, `/en/`, `/pt/`, `/ko/`); la raíz detecta el idioma del navegador
  y recuerda la elección del visitante.
- Repositorios recientes cargados en vivo desde la API de GitHub.
- Visor de certificados, formulario de contacto con EmailJS y menú responsive.
- Accesible por teclado, respeta `prefers-reduced-motion` y sin dependencias de CDN (fuentes e íconos van en el build).

## Arquitectura

El contenido, la lógica y la interfaz están separados:

```text
src/
├── app/[locale]/        Rutas: layout (metadatos, <html lang>) y página por idioma
├── components/
│   ├── layout/          Navbar, selector de idioma y footer
│   ├── sections/        Una carpeta por sección (Hero, Projects, Skills, About, …)
│   └── ui/              Piezas reutilizables: Button, Section, Lightbox, Toast, RichText
├── constants/           Datos que no dependen del idioma: URLs, tecnologías, cifras, imágenes
├── hooks/               Lógica de interfaz: useScrolled, useActiveSection, useGitHubRepos,
│                        useContactForm, useToast, useDialogBehavior, useRememberLocale
├── i18n/
│   ├── config.ts        Idiomas disponibles y utilidades
│   ├── types.ts         Contrato del diccionario (TypeScript obliga a que cada idioma esté completo)
│   └── dictionaries/    es.ts, en.ts, pt.ts, ko.ts
├── lib/                 Funciones puras: API de GitHub, formato con Intl, validación del contacto
├── styles/globals.css   Tokens de diseño y estilos base
└── types/               Tipos compartidos del contenido
public/                  CV, certificados, favicon y la página de entrada que detecta el idioma
```

- **Server Components por defecto.** Solo son de cliente los componentes con interacción
  (navbar, certificados, repos de GitHub y contacto).
- **CSS Modules** por componente; los colores y medidas salen de variables en `globals.css`.
- **Sin texto en los componentes.** Cada sección recibe su parte del diccionario como props.

### Agregar o editar contenido

| Quiero cambiar…                              | Archivo                                      |
| -------------------------------------------- | -------------------------------------------- |
| Un texto en cualquier idioma                 | `src/i18n/dictionaries/<idioma>.ts`          |
| Tecnologías, enlaces o cifras de un proyecto | `src/constants/projects.ts`                  |
| Una certificación                            | `src/constants/certifications.ts` + diccionarios |
| Correo, redes o enlaces                      | `src/constants/site.ts`                      |

Al agregar un proyecto o certificación nuevos, TypeScript marca los diccionarios a los que les falta la traducción.

## Desarrollo

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev        # http://localhost:3000/es/
npm run verify     # lint + typecheck + build (genera /out)
```

## Despliegue

GitHub Pages sirve la rama `gh-pages` (Settings → Pages → *Deploy from a branch* → `gh-pages` / root),
que contiene solo el sitio compilado.

- **Automático:** cada push a `main` ejecuta [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
  (lint, typecheck, build) y publica en `gh-pages`. Los pull requests solo se verifican.
- **Manual:** `npm run deploy` hace lo mismo desde tu computadora.

## Autor

**Andrés Quirós Rojas**
Estudiante de Ingeniería en Computación — Tecnológico de Costa Rica

[GitHub](https://github.com/AnQuiro20) · [LinkedIn](https://www.linkedin.com/in/andres-quir%C3%B3s-rojas-b769a0366) · [Correo](mailto:quirosandres230@gmail.com)
