## 📝 Revisión del proyecto Starwars blog reading list

### ✅ Aspectos Positivos

1. **Tema visual con personalidad propia**: La idea de alternar entre varios temas (`jedi`, `sith`, `mando`, etc.) hace que el proyecto tenga identidad y demuestra iniciativa más allá del mínimo del ejercicio.

2. **Favoritos sin duplicados**: La lógica original ya evitaba agregar el mismo favorito más de una vez, lo cual es una buena base para el store global.

3. **Extras útiles en Home**: El buscador y la paginación local mostraban intención de mejorar la experiencia del usuario por encima de la solución mínima.

### 🔍 Áreas de Mejora

#### 1. La arquitectura global no seguía el patrón del boilerplate

El problema principal no era visual ni funcional: el proyecto mantenía dos implementaciones distintas de estado global y ninguna seguía el patrón esperado de un único `store.js` + `useGlobalReducer`.

**Código actual:**

```jsx
// src/store/context.jsx
export const Context = createContext();

export const Provider = ({ children }) => {
  const [store, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    const loadData = async () => {
      // fetches aquí
    };

    loadData();
  }, []);

  return (
    <Context.Provider value={{ store, dispatch }}>
      {children}
    </Context.Provider>
  );
};
```

```jsx
// src/components/hooks/useGlobalReducer.jsx
const useGlobalReducer = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  // otro store distinto
  return { store: state, dispatch };
};
```

**Código mejorado:**

```jsx
// src/store.js
export const initialStore = () => ({
  catalog: { people: [], planets: [], vehicles: [] },
  detailCache: { people: {}, planets: {}, vehicles: {} },
  favorites: [],
  theme: "jedi",
  status: {
    catalog: { isLoading: false, error: null, hasLoaded: false },
    detail: { isLoading: false, error: null, activeKey: null }
  }
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case ACTION_TYPES.loadCatalogSuccess:
      return {
        ...store,
        catalog: action.payload
      };
    default:
      throw new Error("Unknown action.");
  }
}
```

```jsx
// src/hooks/useGlobalReducer.jsx
export function StoreProvider({ children }) {
  const [store, dispatch] = useReducer(storeReducer, initialStore());
  return (
    <StoreContext.Provider value={{ store, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
}
```

**¿Por qué es mejor?**

- Hay una sola fuente de verdad para toda la app.
- El reducer queda puro y predecible.
- Se alinea con la solución de referencia y con la rúbrica del proyecto.

#### 2. Los fetch estaban repartidos entre provider, hook y vista

La app hacía HTTP en varios sitios distintos: el provider cargaba el catálogo, `Single.jsx` hacía el detalle y el hook alternativo también tenía sus propios fetches. Eso complica mantenimiento y rompe la separación de responsabilidades.

**Código actual:**

```jsx
useEffect(() => {
  const fetchDetails = async () => {
    const res = await fetch(`https://www.swapi.tech/api/${type}/${uid}`);
    const json = await res.json();
    setData(json.result);
  };

  fetchDetails();
}, [type, uid]);
```

**Código mejorado:**

```jsx
// src/services/swapi.js
export const loadDetail = async (
  dispatch,
  { type, uid, cachedDetail = null, forceReload = false }
) => {
  dispatch({
    type: ACTION_TYPES.loadDetailStart,
    payload: `${type}:${uid}`,
  });

  if (cachedDetail && !forceReload) {
    dispatch({
      type: ACTION_TYPES.loadDetailSuccess,
      payload: cachedDetail,
    });
    return;
  }

  try {
    const detail = await fetchResourceDetail(type, uid);
    dispatch({
      type: ACTION_TYPES.loadDetailSuccess,
      payload: detail,
    });
  } catch (error) {
    dispatch({
      type: ACTION_TYPES.loadDetailError,
      payload: error.message || "Unable to load this resource.",
    });
  }
};
```

**¿Por qué es mejor?**

- Toda la lógica HTTP queda centralizada en un servicio.
- Las vistas solo deciden cuándo cargar, no cómo hacer la petición.
- Es mucho más fácil añadir retry, cache y manejo de errores consistentes.

#### 3. Faltaban estados de error/retry claros y la herramienta de lint estaba rota

El detalle tenía un `Loader`, pero no existía un flujo completo de `loading + error + retry` en Home y tampoco había cache de detalle. Además, `npm run lint` no encontraba configuración porque el archivo estaba en `eslint.cjs`.

**Código actual:**

```jsx
if (!data) return <Loader />;
```

**Código mejorado:**

```jsx
if (store.status.detail.isLoading && !item) {
  return <section className="hero-panel">Loading...</section>;
}

if (store.status.detail.error && !item) {
  return (
    <div className="alert alert-danger">
      <button onClick={() => loadDetail(dispatch, { type, uid, forceReload: true })}>
        Retry
      </button>
    </div>
  );
}
```

**¿Por qué es mejor?**

- El usuario entiende qué está pasando y puede reintentar.
- El detalle reutiliza cache en vez de pedir siempre los mismos datos.
- `npm run lint` vuelve a ser una herramienta útil al renombrar a `.eslintrc.cjs`.

## 🎯 Patrones y Anti-patrones Identificados

### Patrones Positivos Encontrados ✅

#### 1. Reducer con favoritos sin duplicados

**Tipo:** Patrón ✅

**Descripción:** El estado original ya comprobaba si un favorito existía antes de agregarlo.

**Dónde aparece:**
- Archivo: `src/store/context.jsx`

**¿Por qué es importante?**

- Evita datos repetidos en UI y dropdown.
- Demuestra comprensión de actualizaciones inmutables.
- Es una base correcta para luego migrar la lógica a `store.js`.

#### 2. Sistema de temas globales

**Tipo:** Patrón ✅

**Descripción:** El cambio de tema estaba integrado en el estado global y afectaba a toda la aplicación.

**Dónde aparece:**
- Archivo: `src/store/context.jsx`
- Archivo: `src/pages/Layout.jsx`

**¿Por qué es importante?**

- Muestra una buena idea de estado compartido real.
- Tiene valor visual y de UX.
- Era una funcionalidad extra que valía la pena conservar en la corrección.

### Anti-patrones a Mejorar ❌

#### 1. Dos stores distintos para la misma app

**Tipo:** Anti-patrón ❌

**Descripción:** Existían `src/store/context.jsx` y `src/components/hooks/useGlobalReducer.jsx`, ambos intentando resolver el mismo problema de estado global.

**Alternativa:**

```jsx
// Un solo store global
// Un solo hook global
// Un solo provider
```

**Conceptos relacionados:**

- Single source of truth
- Context API
- useReducer

#### 2. Fetch mezclado con UI y provider

**Tipo:** Anti-patrón ❌

**Descripción:** Las peticiones estaban dispersas entre el provider, el hook alternativo y la vista de detalle.

**Alternativa:**

```jsx
// services/swapi.js
export const loadCatalog = async (dispatch) => { /* ... */ };
export const loadDetail = async (dispatch, params) => { /* ... */ };
```

**Conceptos relacionados:**

- Separación de responsabilidades
- Efectos secundarios
- Servicios HTTP

## 📊 Evaluación Detallada

### Criterios de Evaluación (Total: 62/100)

| Criterio | Puntos | Obtenido | Comentario |
|----------|--------|----------|------------|
| **Funcionalidad Básica** | 30 | 24 | La app cargaba categorías reales y tenía detalle/favoritos, pero faltaban estados completos de error y retry. |
| **Código Limpio** | 20 | 11 | Había nombres aceptables, pero la convención del starter no se respetaba y quedaba código legacy duplicado. |
| **Estructura** | 15 | 3 | No existía un `store.js` central ni una capa de servicios; la arquitectura estaba partida en varias implementaciones. |
| **Buenas Prácticas** | 15 | 8 | Las actualizaciones eran inmutables, pero los fetch estaban en lugares incorrectos y no había cache defensiva. |
| **HTML/CSS** | 10 | 9 | El proyecto tenía personalidad visual y varios temas, con layout generalmente claro. |
| **UX/Animaciones** | 10 | 7 | Favoritos e imágenes tenían algo de feedback, pero faltaban loading/error/retry claros y una ruta de detalle alineada con la solución. |
| **TOTAL** | **100** | **62** | **⚠️ Necesita mejora** |

### Desglose de Puntos Perdidos (-38 puntos)

1. **-10 puntos** - La app no seguía el patrón del starter: había dos stores distintos y no existía un `store.js` global como en la solución.
2. **-8 puntos** - Los fetch estaban repartidos entre provider, hook alternativo y vista, sin una capa de servicios HTTP.
3. **-6 puntos** - Faltaban estados completos de `loading`, error visible y `retry` para el catálogo y el detalle.
4. **-4 puntos** - No había cache de detalle ni manejo defensivo de rutas o tipos inválidos.
5. **-4 puntos** - El lint estaba roto porque ESLint no detectaba `eslint.cjs` como configuración.
6. **-3 puntos** - La ruta principal de detalle no seguía el contrato `/:type/:uid` de la rúbrica.
7. **-3 puntos** - Quedaban archivos legacy y wiring duplicado (`App.jsx`, `routes.jsx`, hook alternativo, provider custom).

### Cómo Llegar a 100/100

Aplicando las correcciones de este PR:

- ✅ +14 puntos - Reorganizar toda la arquitectura a `store.js` + `useGlobalReducer.jsx` + `services/swapi.js`.
- ✅ +10 puntos - Mover toda la lógica async fuera del reducer y de las vistas hacia servicios reutilizables.
- ✅ +6 puntos - Añadir `loading`, error, `retry` y cache de detalle consistentes.
- ✅ +4 puntos - Recuperar la herramienta de calidad arreglando `.eslintrc.cjs`.
- ✅ +4 puntos - Limpiar archivos legacy, corregir la ruta `/:type/:uid` y reforzar favoritos/semántica.

**= 100/100** 🎉

### 📊 Resumen

| Aspecto | Estado |
|---------|--------|
| Datos reales desde SWAPI | ✅ Bien |
| Favoritos globales | ✅ Buena base |
| Arquitectura del store | ❌ Muy desviada de la solución |
| Servicios HTTP | ❌ Ausentes |
| Loading / error / retry | ⚠️ Incompleto |
| Estilo visual | ✅ Fuerte |

**Nota final**: El proyecto tenía una base funcional creativa y una identidad visual clara, pero la arquitectura estaba lejos del patrón exigido en este ejercicio. La corrección se centró en ordenar el flujo de datos y alinear el proyecto con la solución oficial sin perder la personalidad del alumno. 🎉
