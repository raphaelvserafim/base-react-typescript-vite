export const configs = {
  LOGO: import.meta.env.VITE_LOGO,
  NAME: import.meta.env.VITE_NAME,
  API_URL: import.meta.env.VITE_API_URL,
  RECAPTCHA_SITE_KEY: import.meta.env.VITE_RECAPTCHA_SITE_KEY,
  COLORS: {
    PRIMARY: "#207124",
    PRIMARY_HOVER: "#047857",
    PRIMARY_LIGHT: "#D1FAE5",
  },
  LOCAL_STORAGE: {
    SESSION: `${import.meta.env.VITE_NAME?.trim()}_SESSION`,
    DEVICE_ID: `${import.meta.env.VITE_NAME?.trim()}_DEVICE_ID`,
  }
}

export const API_ROUTES = {
  AUTH: "/v1/auth",
}