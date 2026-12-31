export const routes = [
  ["jsDelivr", "cdn.jsdelivr.net", "全球"],
  ["JSDMirror", "cdn.jsdmirror.cn", "国内镜像"],
  ["JSDMirror Global", "cdn.jsdmirror.com", "备用镜像"],
  ["Fastly", "fastly.jsdelivr.net", "全球"],
  ["Gcore", "gcore.jsdelivr.net", "全球"],
  ["ZZKO", "jsd.cdn.zzko.cn", "备用镜像"],
] as const;
export const example =
  "https://github.com/jquery/jquery/blob/3.7.1/dist/jquery.min.js";
export function convert(input: string) {
  const raw = input.trim();
  if (!raw) throw Error("请先输入 GitHub 文件链接");
  if (raw.includes("\\") || /token=|signature=/i.test(raw))
    throw Error("请使用不含访问令牌的公开文件链接");
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
  } catch {
    throw Error("链接格式有误");
  }
  const github = ["github.com", "www.github.com"].includes(url.hostname);
  if (
    url.username ||
    url.password ||
    url.port ||
    (!github &&
      !["raw.githubusercontent.com", "raw.github.com"].includes(url.hostname))
  )
    throw Error("仅支持 GitHub 和 GitHub Raw 文件链接");
  let parts: string[];
  try {
    parts = url.pathname.slice(1).split("/").map(decodeURIComponent);
  } catch {
    throw Error("路径编码有误");
  }
  const [owner, repo, ...rest] = parts;
  if (
    !/^[a-zA-Z0-9-]+$/.test(owner) ||
    !repo ||
    !/^[a-zA-Z0-9_.-]+$/.test(repo) ||
    (github && !["blob", "raw"].includes(rest.shift() || ""))
  )
    throw Error("请打开仓库中的具体文件，复制文件地址或 Raw 链接");
  if (rest[0] === "refs" && ["heads", "tags"].includes(rest[1]))
    rest.splice(0, 2);
  if (rest.length < 2 || rest.some((x) => !x || /[\\/]/.test(x)))
    throw Error("请检查分支和文件路径是否完整");
  const [ref, ...path] = rest.map(encodeURIComponent);
  return "/gh/" + owner + "/" + repo + "@" + ref + "/" + path.join("/");
}
