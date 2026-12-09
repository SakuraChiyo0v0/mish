/**
 * 轻量 i18n：key 就是英文原文，`t(key)` 返回当前语言文案。
 * 默认中文，语言存在 localStorage 里；切换后刷新页面生效（切换按钮后续再做）。
 */
import zh from "./i18n.zh.json";

export type Lang = "zh" | "en";

const STORAGE_KEY = "mish.lang";

function initial(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "zh" || saved === "en") return saved;
  } catch {
    /* ignore */
  }
  return "zh";
}

let current: Lang = initial();

const dict: Record<string, string> = zh as Record<string, string>;

export function getLang(): Lang {
  return current;
}

export function setLang(lang: Lang): void {
  current = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    /* ignore */
  }
  location.reload();
}

/** 取当前语言文案；缺词时回落到英文 key。 */
export function t(key: string, params?: Record<string, string | number>): string {
  let text = current === "zh" ? dict[key] ?? key : key;
  if (params) {
    for (const [name, value] of Object.entries(params)) {
      text = text.replaceAll(`{${name}}`, String(value));
    }
  }
  return text;
}
