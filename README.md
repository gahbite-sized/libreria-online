# 📖 Páginas & Co. — Librería Online

> Proyecto académico con **React.js + Vite**, consumiendo la **Open Library API**.

## Descripción

**Páginas & Co.** es una librería online interactiva que permite buscar, explorar y agregar libros al carrito. Consume la API pública de Open Library (Internet Archive) con `axios`.

## Requisitos Funcionales

| # | Requisito | Estado |
|---|-----------|--------|
| RF-01 | Buscar libros por título, autor o tema | ✅ |
| RF-02 | Explorar libros por categorías predefinidas | ✅ |
| RF-03 | Ver portada, autor, año, páginas y rating | ✅ |
| RF-04 | Agregar libros al carrito de compras | ✅ |
| RF-05 | Ajustar cantidad en el carrito | ✅ |
| RF-06 | Eliminar libros del carrito | ✅ |
| RF-07 | Ver total calculado automáticamente | ✅ |
| RF-08 | Interfaz responsiva para móvil y escritorio | ✅ |

## Requisitos Técnicos

| Requisito | Implementación |
|-----------|---------------|
| ✅ Interfaz interactiva y responsiva | CSS Grid, Flexbox, media queries, animaciones |
| ✅ Componentes funcionales React | Todos son `function Component()` |
| ✅ Consumo de API con `axios` | Open Library API pública |
| ✅ Estilos CSS | CSS Modules por componente + variables CSS globales |
| ✅ Código bien estructurado | Custom hooks, Context API, separación de responsabilidades |

## Arquitectura

```
src/
├── hooks/
│   ├── useBooks.js    # Lógica de búsqueda y API
│   └── useCart.jsx    # Estado global del carrito (Context API)
├── components/
│   ├── Navbar.jsx     # Barra de navegación + buscador
│   ├── Hero.jsx       # Sección de bienvenida
│   ├── CategoryBar.jsx
│   ├── BookCard.jsx   # Tarjeta de libro
│   ├── BookGrid.jsx   # Grilla de resultados
│   ├── CartSidebar.jsx
│   └── Footer.jsx
├── App.jsx
└── index.css
```

## API Consumida

**Open Library** — `https://openlibrary.org` (gratuita, sin API key)

| Endpoint | Uso |
|----------|-----|
| `/search.json?q=query` | Búsqueda libre |
| `/subjects/{subject}.json` | Por categoría |
| `covers.openlibrary.org/b/id/{id}-M.jpg` | Portadas |

## Instalación

```bash
git clone https://github.com/tu-usuario/paginas-co.git
cd paginas-co
npm install
npm run dev        # http://localhost:5173
npm run build      # Build producción
```

## Conceptos React Aplicados

- **Componentes funcionales** con JSX
- **Hooks personalizados** (`useBooks`, `useCart`)
- **Context API** para estado global del carrito
- **useState / useCallback** para manejo de estado y optimización
- **CSS Modules** para estilos encapsulados
- **Props y composición** de componentes
