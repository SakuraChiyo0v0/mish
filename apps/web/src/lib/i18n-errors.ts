/**
 * 错误信息本地化：后端/校验层返回的是英文，显示前过一层 te()。
 * 有精确词条用词条，带变量的用正则模板，匹配不上就原样返回（不会吞信息）。
 */
import zh from "./i18n.zh.json";
import { getLang } from "./i18n";

const dict = zh as Record<string, string>;

const PATTERNS: Array<[RegExp, string]> = [
  [/^Report field "(.+)" must be a string\.$/, "报告字段「$1」必须是字符串。"],
  [/^Report field "(.+)" must be a number >= (.+)\.$/, "报告字段「$1」必须是 ≥ $2 的数字。"],
  [/^Report field "(.+)" is not a valid date\.$/, "报告字段「$1」不是合法日期。"],
  [/^Report field "(.+)" must be an object\.$/, "报告字段「$1」必须是对象。"],
  [/^Unknown tree node kind "(.+)"\.$/, "未知的节点类型「$1」。"],
  [/^Report tree node kind "(.+)" .*$/, "节点类型「$1」数据不合法。"],
  [/^HTTP (\d{3})$/, "请求失败（HTTP $1）"],
];

export function te(message: string): string {
  if (getLang() === "en") return message;
  const text = message.trim();
  if (dict[text]) return dict[text];
  for (const [re, rep] of PATTERNS) {
    if (re.test(text)) return text.replace(re, rep);
  }
  return message;
}
