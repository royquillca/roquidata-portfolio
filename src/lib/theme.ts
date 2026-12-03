export const themeKey = "roquidata-theme";
export const colorSchemeQuery = "(prefers-color-scheme: dark)";

// Static inline source runs before the first paint. CSS handles the OS preference.
export const applySavedTheme = `try{const t=localStorage.getItem(${JSON.stringify(themeKey)});if(t==="dark"||t==="light")document.documentElement.dataset.theme=t}catch{}`;
