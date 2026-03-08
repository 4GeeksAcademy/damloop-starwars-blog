import { ACTION_TYPES } from "../store.js";

const API_BASE_URL = "https://www.swapi.tech/api";

export const RESOURCE_CONFIG = {
  people: {
    label: "Characters",
    imagePath: "characters",
    cardFields: ["gender", "hair_color", "eye_color"],
  },
  planets: {
    label: "Planets",
    imagePath: "planets",
    cardFields: ["population", "terrain", "climate"],
  },
  vehicles: {
    label: "Vehicles",
    imagePath: "vehicles",
    cardFields: ["model", "manufacturer", "cost_in_credits"],
  },
};

const DETAIL_FIELDS_TO_HIDE = new Set(["created", "edited", "url", "homeworld"]);

const requestJson = async (url) => {
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`SWAPI responded with status ${response.status}`);
  }

  const payload = await response.json();

  if (!payload) {
    throw new Error("SWAPI returned an empty payload");
  }

  return payload;
};

const normalizeResource = (type, summary, detailResult) => {
  const properties = detailResult?.properties || {};

  return {
    uid: String(summary?.uid ?? detailResult?.uid ?? ""),
    type,
    name: summary?.name ?? properties.name ?? "Unknown resource",
    description: detailResult?.description || "",
    properties,
  };
};

export const isSupportedType = (type) => Object.hasOwn(RESOURCE_CONFIG, type);

export const buildFallbackImage = (label = "Star Wars") => {
  const safeLabel = String(label).slice(0, 28);
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 340">
      <rect width="600" height="340" fill="#0b1220" />
      <circle cx="90" cy="74" r="3" fill="#f8f9fa" />
      <circle cx="220" cy="38" r="2" fill="#f8f9fa" />
      <circle cx="540" cy="90" r="2.5" fill="#f8f9fa" />
      <circle cx="430" cy="46" r="1.8" fill="#f8f9fa" />
      <text x="50%" y="48%" text-anchor="middle" font-size="42" fill="#f7d354" font-family="Arial, sans-serif">STAR WARS</text>
      <text x="50%" y="63%" text-anchor="middle" font-size="26" fill="#d9e2f2" font-family="Arial, sans-serif">${safeLabel}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
};

export const getResourceImageUrl = (type, uid) => {
  if (!isSupportedType(type)) {
    return buildFallbackImage("Star Wars");
  }

  return `https://starwars-visualguide.com/assets/img/${RESOURCE_CONFIG[type].imagePath}/${uid}.jpg`;
};

export const fetchResourceDetail = async (type, uid) => {
  if (!isSupportedType(type)) {
    throw new Error(`Unsupported resource type: ${type}`);
  }

  const payload = await requestJson(`${API_BASE_URL}/${type}/${uid}`);

  return normalizeResource(type, { uid }, payload.result);
};

export const fetchCollectionWithDetails = async (type, limit = 10) => {
  if (!isSupportedType(type)) {
    throw new Error(`Unsupported resource type: ${type}`);
  }

  const payload = await requestJson(`${API_BASE_URL}/${type}?page=1&limit=${limit}`);
  const resources = payload.results || [];

  return Promise.all(
    resources.map(async (resource) => {
      const detail = await fetchResourceDetail(type, resource.uid);

      return normalizeResource(type, resource, detail);
    })
  );
};

export const fetchHomeCatalog = async () => {
  const [people, planets, vehicles] = await Promise.all([
    fetchCollectionWithDetails("people"),
    fetchCollectionWithDetails("planets"),
    fetchCollectionWithDetails("vehicles"),
  ]);

  return { people, planets, vehicles };
};

export const loadCatalog = async (
  dispatch,
  { hasLoaded = false, forceReload = false } = {}
) => {
  if (hasLoaded && !forceReload) {
    return;
  }

  dispatch({
    type: ACTION_TYPES.loadCatalogStart,
  });

  try {
    const catalog = await fetchHomeCatalog();

    dispatch({
      type: ACTION_TYPES.loadCatalogSuccess,
      payload: catalog,
    });
  } catch (error) {
    dispatch({
      type: ACTION_TYPES.loadCatalogError,
      payload: error.message || "Unable to load the Star Wars catalog.",
    });
  }
};

export const loadDetail = async (
  dispatch,
  { type, uid, cachedDetail = null, forceReload = false }
) => {
  if (!isSupportedType(type)) {
    dispatch({
      type: ACTION_TYPES.loadDetailError,
      payload: `Unsupported resource type: ${type}`,
    });
    return;
  }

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

export const formatPropertyLabel = (propertyName) =>
  propertyName
    .replace(/_/g, " ")
    .replace(/\b\w/g, (character) => character.toUpperCase());

export const getCardHighlights = (type, properties = {}) => {
  const config = RESOURCE_CONFIG[type];

  if (!config) {
    return [];
  }

  return config.cardFields.map((fieldName) => ({
    label: formatPropertyLabel(fieldName),
    value: properties[fieldName] || "Unknown",
  }));
};

export const getDetailEntries = (properties = {}) =>
  Object.entries(properties)
    .filter(
      ([key, value]) =>
        key !== "name" &&
        !DETAIL_FIELDS_TO_HIDE.has(key) &&
        value !== null &&
        value !== undefined &&
        value !== ""
    )
    .map(([key, value]) => ({
      key,
      label: formatPropertyLabel(key),
      value,
    }));
