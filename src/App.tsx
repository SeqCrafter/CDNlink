import { useEffect, useState } from "react";
import {
  Moon,
  Sun,
  Link2,
  Clipboard,
  Zap,
  FlaskConical,
  X,
  Gauge,
  Copy,
  Check,
  ExternalLink,
  Cloud,
  Globe,
  Signal,
  LoaderCircle,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group";
import { HistoryDialog, HelpDialog } from "./ResourceDialogs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Table, TableBody, TableCell, TableRow } from "@/components/ui/table";
import { routes, convert, example } from "./convert";
import Hero from "./Hero";

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Private browsing may block storage. */
  }
}
function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function recent(): string[] {
  try {
    const list = JSON.parse(read("links") || "[]");
    return Array.isArray(list)
      ? list.filter((x) => typeof x === "string").slice(0, 10)
      : [];
  } catch {
    return [];
  }
}
const icons = ["jsdelivr", "", "", "fastly", "gcore", ""];
export default function App() {
  const [dark, setDark] = useState(() => read("theme") === "dark");
  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);
  const [history, setHistory] = useState(recent);
  function updateHistory(list: string[]) {
    setHistory(list);
    save("links", JSON.stringify(list));
  }
  const [input, setInput] = useState(""),
    [path, result] = useState(""),
    [error, warn] = useState(""),
    [copied, mark] = useState("");
  const [times, setTimes] = useState<Record<string, number>>({}),
    [busy, setBusy] = useState(false);
  function edit(value: string) {
    setInput(value);
    result("");
    warn("");
    mark("");
  }
  function submit(value: string) {
    edit(value);
    try {
      result(convert(value));
      const clean = value.trim().split(/[?#]/)[0];
      const list = [clean, ...history.filter((x) => x !== clean)].slice(0, 10);
      updateHistory(list);
    } catch (e) {
      warn((e as Error).message);
    }
  }
  async function paste() {
    try {
      edit(await navigator.clipboard.readText());
    } catch {
      warn("无法读取剪贴板，请在输入框内手动粘贴。");
    }
  }
  async function copy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      mark(url);
      setTimeout(() => mark((old) => (old === url ? "" : old)), 1800);
    } catch {
      window.prompt("请手动复制链接", url);
    }
  }
  async function test() {
    setBusy(true);
    setTimes({});
    await Promise.all(
      routes.map(async ([, host]) => {
        const start = performance.now();
        let ms = -1;
        try {
          const response = await fetch("https://" + host + convert(example), {
            cache: "no-store",
            credentials: "omit",
            signal: AbortSignal.timeout(8000),
          });
          if (response.ok && (await response.text()).startsWith("/*! jQuery"))
            ms = Math.round(performance.now() - start);
        } catch {
          /* timeout, CORS or offline */
        }
        setTimes((old) => ({ ...old, [host]: ms }));
      }),
    );
    setBusy(false);
  }
  return (
    <>
      <header>
        <nav>
          <div className="brand">
            <img src="/favicon.svg" alt="" />
            CDNLink
          </div>
          <HistoryDialog
            entries={history}
            onChange={updateHistory}
            onConvert={submit}
          />
          <HelpDialog onConvert={submit} />
          <Separator orientation="vertical" className="mx-1 h-5!" />
          <Button
            size="icon"
            variant="ghost"
            aria-label="切换主题"
            onClick={() => {
              save("theme", dark ? "light" : "dark");
              setDark(!dark);
            }}
          >
            {dark ? (
              <Sun data-icon="inline-start" />
            ) : (
              <Moon data-icon="inline-start" />
            )}
          </Button>
        </nav>
      </header>
      <main>
        <Hero />
        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit(input);
          }}
        >
          <FieldGroup className="gap-5">
            <Field data-invalid={!!error} className="gap-3">
              <div className="row">
                <FieldLabel htmlFor="link">
                  <img className="github" src="/github.svg" alt="" />
                  GitHub 链接
                </FieldLabel>
                <Button
                  type="button"
                  size="sm"
                  variant="link"
                  onClick={() => edit(example)}
                >
                  <FlaskConical data-icon="inline-start" />
                  填入示例
                </Button>
              </div>
              <InputGroup className="h-13">
                <InputGroupAddon className="pl-4">
                  <Link2 />
                </InputGroupAddon>
                <InputGroupInput
                  id="link"
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  value={input}
                  onChange={(e) => edit(e.target.value)}
                  aria-invalid={!!error}
                  aria-describedby={error ? "err" : undefined}
                  placeholder="粘贴 GitHub 文件链接或 Raw 链接"
                />
                <InputGroupAddon align="inline-end" className="pr-4">
                  {input ? (
                    <InputGroupButton
                      aria-label="清空"
                      onClick={() => edit("")}
                    >
                      <X data-icon="inline-start" />
                    </InputGroupButton>
                  ) : (
                    <InputGroupButton size="sm" onClick={paste}>
                      <Clipboard data-icon="inline-start" />
                      粘贴
                    </InputGroupButton>
                  )}
                </InputGroupAddon>
              </InputGroup>
              {error && <FieldError id="err">{error}</FieldError>}
            </Field>
            <Button size="lg" type="submit">
              <Zap fill="currentColor" data-icon="inline-start" />
              转换链接
            </Button>
          </FieldGroup>
        </form>
        <section>
          <div className="row heading">
            <h2>
              <Layers />
              {path ? "转换结果" : "CDN 节点"}
              <Badge variant="secondary">{routes.length}</Badge>
            </h2>
            <Button variant="outline" disabled={busy} onClick={test}>
              {busy ? (
                <LoaderCircle
                  className="animate-spin"
                  data-icon="inline-start"
                />
              ) : (
                <Gauge data-icon="inline-start" />
              )}
              {busy
                ? "测速中"
                : Object.keys(times).length
                  ? "重新测速"
                  : "一键测速"}
            </Button>
          </div>
          <div className="panel">
            <Table aria-label="CDN 节点" className="table-fixed">
              <TableBody>
                {routes.map(([name, host, region], i) => {
                  const url = "https://" + host + path,
                    ms = times[host];
                  return (
                    <TableRow key={host}>
                      <TableCell>
                        <div className="node">
                          <div className={"logo logo" + i}>
                            {icons[i] ? (
                              <img src={"/" + icons[i] + ".svg"} alt="" />
                            ) : i === 1 ? (
                              <Cloud />
                            ) : (
                              <Globe />
                            )}
                          </div>
                          <div className={path ? "detail output" : "detail"}>
                            <div className="name">
                              {name}
                              {region !== "全球" && (
                                <Badge variant="secondary">{region}</Badge>
                              )}
                            </div>
                            {path ? (
                              <a target="_blank" rel="noreferrer" href={url}>
                                {url}
                              </a>
                            ) : (
                              <code>{host}</code>
                            )}
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="w-24">
                        <div
                          className="speed"
                          data-ready={ms >= 0}
                          aria-live="polite"
                        >
                          <Signal />
                          {ms === undefined
                            ? busy
                              ? "测速中"
                              : "未测速"
                            : ms < 0
                              ? "不可用"
                              : ms + " ms"}
                        </div>
                      </TableCell>
                      {path && (
                        <TableCell className="w-20">
                          <Button
                            variant="ghost"
                            size="icon"
                            aria-label={"复制 " + name}
                            title={copied === url ? "已复制" : "复制链接"}
                            onClick={() => copy(url)}
                          >
                            {copied === url ? (
                              <Check data-icon="inline-start" />
                            ) : (
                              <Copy data-icon="inline-start" />
                            )}
                          </Button>
                          <Button asChild variant="ghost" size="icon">
                            <a
                              href={url}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={"打开 " + name}
                            >
                              <ExternalLink data-icon="inline-start" />
                            </a>
                          </Button>
                        </TableCell>
                      )}
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </section>
        <footer>
          <ShieldCheck />
          链接在浏览器本地转换，历史记录仅保存在本机
        </footer>
      </main>
    </>
  );
}
