import { THEME_STORAGE_KEY, themeNames, themes, type ThemeName } from "@/config/themes";

/** CSS for every theme, keyed by html[data-theme]. The default theme also applies to :root. */
export function themeCss(defaultTheme: ThemeName): string {
  return themeNames
    .map((name) => {
      const c = themes[name].colors;
      const selector = name === defaultTheme ? `:root,[data-theme="${name}"]` : `[data-theme="${name}"]`;
      return `${selector}{--brand-ink:${c.ink};--brand-midnight:${c.midnight};--brand-champagne:${c.champagne};--brand-ivory:${c.ivory};--brand-stone:${c.stone};--brand-slate:${c.slate}}`;
    })
    .join("");
}

/**
 * Runs before first paint so a theme picked in the demo switcher doesn't flash
 * the default colours on reload. Only emitted when the switcher is enabled.
 */
export function themeInitScript(): string {
  const allowed = JSON.stringify(themeNames);
  return `try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t&&${allowed}.indexOf(t)>-1)document.documentElement.dataset.theme=t}catch(e){}`;
}
