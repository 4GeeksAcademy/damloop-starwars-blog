const THEMES = ["jedi", "sith", "mando", "imperio", "rebelde", "holograma"];

export const ACTION_TYPES = {
  loadCatalogStart: "load_catalog_start",
  loadCatalogSuccess: "load_catalog_success",
  loadCatalogError: "load_catalog_error",
  loadDetailStart: "load_detail_start",
  loadDetailSuccess: "load_detail_success",
  loadDetailError: "load_detail_error",
  toggleFavorite: "toggle_favorite",
  removeFavorite: "remove_favorite",
  nextTheme: "next_theme",
};

const mergeCatalogIntoCache = (detailCache, catalog) => ({
  people: {
    ...detailCache.people,
    ...Object.fromEntries(catalog.people.map((item) => [item.uid, item])),
  },
  planets: {
    ...detailCache.planets,
    ...Object.fromEntries(catalog.planets.map((item) => [item.uid, item])),
  },
  vehicles: {
    ...detailCache.vehicles,
    ...Object.fromEntries(catalog.vehicles.map((item) => [item.uid, item])),
  },
});

export const initialStore = () => ({
  catalog: {
    people: [],
    planets: [],
    vehicles: [],
  },
  detailCache: {
    people: {},
    planets: {},
    vehicles: {},
  },
  favorites: [],
  theme: "jedi",
  status: {
    catalog: {
      isLoading: false,
      error: null,
      hasLoaded: false,
    },
    detail: {
      isLoading: false,
      error: null,
      activeKey: null,
    },
  },
});

export default function storeReducer(store, action = {}) {
  switch (action.type) {
    case ACTION_TYPES.loadCatalogStart:
      return {
        ...store,
        status: {
          ...store.status,
          catalog: {
            ...store.status.catalog,
            isLoading: true,
            error: null,
          },
        },
      };

    case ACTION_TYPES.loadCatalogSuccess: {
      const nextCatalog = action.payload;

      return {
        ...store,
        catalog: nextCatalog,
        detailCache: mergeCatalogIntoCache(store.detailCache, nextCatalog),
        status: {
          ...store.status,
          catalog: {
            ...store.status.catalog,
            isLoading: false,
            error: null,
            hasLoaded: true,
          },
        },
      };
    }

    case ACTION_TYPES.loadCatalogError:
      return {
        ...store,
        status: {
          ...store.status,
          catalog: {
            ...store.status.catalog,
            isLoading: false,
            error: action.payload,
          },
        },
      };

    case ACTION_TYPES.loadDetailStart:
      return {
        ...store,
        status: {
          ...store.status,
          detail: {
            ...store.status.detail,
            isLoading: true,
            error: null,
            activeKey: action.payload,
          },
        },
      };

    case ACTION_TYPES.loadDetailSuccess: {
      const detail = action.payload;

      return {
        ...store,
        detailCache: {
          ...store.detailCache,
          [detail.type]: {
            ...store.detailCache[detail.type],
            [detail.uid]: detail,
          },
        },
        status: {
          ...store.status,
          detail: {
            ...store.status.detail,
            isLoading: false,
            error: null,
            activeKey: `${detail.type}:${detail.uid}`,
          },
        },
      };
    }

    case ACTION_TYPES.loadDetailError:
      return {
        ...store,
        status: {
          ...store.status,
          detail: {
            ...store.status.detail,
            isLoading: false,
            error: action.payload,
          },
        },
      };

    case ACTION_TYPES.toggleFavorite: {
      const favorite = {
        uid: String(action.payload.uid),
        type: action.payload.type,
        name: action.payload.name,
      };
      const exists = store.favorites.some(
        (item) => item.uid === favorite.uid && item.type === favorite.type
      );

      return {
        ...store,
        favorites: exists
          ? store.favorites.filter(
              (item) =>
                !(item.uid === favorite.uid && item.type === favorite.type)
            )
          : [...store.favorites, favorite],
      };
    }

    case ACTION_TYPES.removeFavorite:
      return {
        ...store,
        favorites: store.favorites.filter(
          (item) =>
            !(
              item.uid === String(action.payload.uid) &&
              item.type === action.payload.type
            )
        ),
      };

    case ACTION_TYPES.nextTheme: {
      const index = THEMES.indexOf(store.theme);
      const next = (index + 1) % THEMES.length;

      return {
        ...store,
        theme: THEMES[next],
      };
    }

    default:
      throw new Error("Unknown action.");
  }
}
