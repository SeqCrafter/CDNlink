import { useState } from "react";
import {
  History,
  CircleHelp,
  BookOpen,
  FileCode2,
  FileImage,
  FileText,
  File,
  ArrowUpRight,
  Trash2,
  ShieldCheck,
  FlaskConical,
  GitBranch,
  Zap,
  Gauge,
  Link2,
  ArrowDown,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Accordion,
  AccordionTrigger,
  AccordionItem,
  AccordionContent,
} from "@/components/ui/accordion";
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyMedia,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { example, convert, routes } from "./convert";

type ConvertProps = { onConvert: (url: string) => void };
function focusHeading(event: Event) {
  const title =
    event.target instanceof HTMLElement &&
    event.target.querySelector<HTMLElement>('[data-slot="dialog-title"]');
  if (title) {
    event.preventDefault();
    title.focus();
  }
}
function Heading({
  icon: Icon,
  title,
  hint,
}: {
  icon: LucideIcon;
  title: string;
  hint: string;
}) {
  return (
    <DialogHeader className="flex-row items-center gap-3">
      <div className="dialog-symbol">
        <Icon aria-hidden="true" />
      </div>
      <div className="flex flex-col gap-1">
        <DialogTitle tabIndex={-1} className="outline-none">
          {title}
        </DialogTitle>
        <DialogDescription>{hint}</DialogDescription>
      </div>
    </DialogHeader>
  );
}
function TryExample({ onConvert }: ConvertProps) {
  return (
    <DialogClose asChild>
      <Button className="h-10 px-5" onClick={() => onConvert(example)}>
        <FlaskConical data-icon="inline-start" />
        试用示例
        <ArrowRight data-icon="inline-end" />
      </Button>
    </DialogClose>
  );
}
function EmptyHistory({ onConvert }: ConvertProps) {
  return (
    <Empty className="px-4 pt-7 pb-9 gap-5">
      <EmptyHeader>
        <EmptyMedia>
          <svg
            width="154"
            height="94"
            viewBox="0 0 154 94"
            aria-hidden="true"
            className="history-drawing"
            fill="none"
          >
            <ellipse
              cx="77"
              cy="48"
              rx="72"
              ry="35"
              stroke="currentColor"
              strokeDasharray="3 5"
              opacity=".4"
              transform="rotate(-12 77 48)"
            />
            <g transform="rotate(-12 68 46)">
              <rect
                x="43"
                y="11"
                width="55"
                height="68"
                rx="10"
                fill="currentColor"
                opacity=".25"
              />
            </g>
            <g transform="rotate(8 78 46)">
              <rect
                x="51"
                y="10"
                width="55"
                height="69"
                rx="10"
                fill="var(--paper)"
                stroke="var(--edge)"
              />
              <path
                d="M62 26h19"
                stroke="currentColor"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <path
                d="M62 39h31m-31 10h26m-26 10h15"
                stroke="var(--edge)"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </g>
            <circle
              cx="103"
              cy="66"
              r="20"
              fill="currentColor"
              stroke="var(--paper)"
              strokeWidth="3"
            />
            <path
              d="M103 56v10l6 4"
              stroke="var(--color-primary-foreground)"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d="M25 18h10m-5-5v10m93 4h8m-4-4v8"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="27" cy="64" r="2.5" fill="currentColor" />
          </svg>
        </EmptyMedia>
        <EmptyTitle>暂无转换记录</EmptyTitle>
        <EmptyDescription>
          转换文件后，你可以在这里再次获取链接。
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <TryExample onConvert={onConvert} />
      </EmptyContent>
    </Empty>
  );
}

function fileInfo(url: string) {
  try {
    const [, , owner, repoRef, ...parts] = decodeURIComponent(
      convert(url),
    ).split("/");
    const [repo, ref] = repoRef.split("@");
    const file = parts.pop()!;
    const icon = /.(png|jpe?g|gif|svg|webp|avif|ico)$/i.test(file)
      ? FileImage
      : /.(jsx?|tsx?|css|json|html|vue|mjs)$/i.test(file)
        ? FileCode2
        : FileText;
    return { file, ref, location: [owner, repo, ...parts].join("/"), icon };
  } catch {
    return { file: url, ref: "", location: "原始链接", icon: File };
  }
}
export function HistoryDialog({
  entries,
  onChange,
  onConvert,
}: ConvertProps & {
  entries: string[];
  onChange: (entries: string[]) => void;
}) {
  const [confirm, setConfirm] = useState(false);
  return (
    <Dialog onOpenChange={() => setConfirm(false)}>
      <DialogTrigger asChild>
        <Button aria-label="历史记录" variant="ghost">
          <History data-icon="inline-start" />
          <span className="max-sm:hidden">历史记录</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="resource-dialog" onOpenAutoFocus={focusHeading}>
        <Heading
          title="历史记录"
          icon={History}
          hint={
            entries.length
              ? "点击重新转换，保留最近 10 条。"
              : "最近 10 条转换记录仅保存在本机。"
          }
        />
        {entries.length ? (
          <>
            <ul className="history-list">
              {entries.map((url) => {
                const { file, ref, location, icon: Icon } = fileInfo(url);
                return (
                  <li key={url}>
                    <DialogClose asChild>
                      <Button
                        variant="ghost"
                        className="min-w-0 flex-1 h-auto justify-start gap-3 py-3"
                        title={url}
                        onClick={() => onConvert(url)}
                      >
                        <span
                          className="file-icon"
                          data-kind={
                            Icon === FileImage
                              ? "image"
                              : Icon === FileCode2
                                ? "code"
                                : "text"
                          }
                        >
                          <Icon data-icon="inline-start" />
                        </span>
                        <span className="flex min-w-0 flex-1 flex-col gap-1 text-left">
                          <span className="flex items-center gap-2">
                            <b className="flex min-w-0" aria-label={file}>
                              <span className="truncate">
                                {Array.from(file).slice(0, -7).join("")}
                              </span>
                              <span className="max-w-full truncate shrink-0">
                                {Array.from(file).slice(-7).join("")}
                              </span>
                            </b>
                            {ref && (
                              <Badge
                                variant="secondary"
                                className="max-w-[42%]"
                              >
                                <GitBranch />
                                <span className="truncate">{ref}</span>
                              </Badge>
                            )}
                          </span>
                          <span className="file-path truncate">{location}</span>
                        </span>
                        <ArrowUpRight data-icon="inline-end" />
                      </Button>
                    </DialogClose>
                    <Button
                      variant="ghost"
                      aria-label={"删除 " + file}
                      title="删除此记录"
                      size="icon"
                      onClick={() => {
                        setConfirm(false);
                        onChange(entries.filter((x) => x !== url));
                      }}
                    >
                      <Trash2 data-icon="inline-start" />
                    </Button>
                  </li>
                );
              })}
            </ul>
            <div className="history-actions">
              {confirm ? (
                <>
                  <strong>清空全部 {entries.length} 条记录？</strong>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setConfirm(false)}
                  >
                    取消
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      onChange([]);
                      setConfirm(false);
                    }}
                  >
                    确认清空
                  </Button>
                </>
              ) : (
                <>
                  <span>
                    <ShieldCheck />
                    仅保存在本机
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setConfirm(true)}
                  >
                    <Trash2 data-icon="inline-start" />
                    清空历史记录
                  </Button>
                </>
              )}
            </div>
          </>
        ) : (
          <EmptyHistory onConvert={onConvert} />
        )}
      </DialogContent>
    </Dialog>
  );
}
const questions = [
  [
    Link2,
    "哪些 GitHub 链接可以转换？",
    "支持公开仓库的文件页和 Raw 链接，可指定分支、标签或提交哈希。分支名含斜杠时，请使用提交永久链接。仓库首页、目录和 Release 附件无法转换。",
  ],
  [
    Gauge,
    "如何选择更快的节点？",
    "点击「一键测速」，各节点会下载同一份 jQuery 样本。耗时越短，当前网络下下载样本越快。请打开目标链接，确认文件也能正常访问。",
  ],
  [
    ShieldCheck,
    "使用第三方镜像要注意什么？",
    "仅转换公开资源。生产代码建议使用提交哈希固定版本，并在引用脚本或样式表时校验文件完整性。",
  ],
] as const;
export function HelpDialog({ onConvert }: ConvertProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button aria-label="使用帮助" variant="ghost">
          <CircleHelp data-icon="inline-start" />
          <span className="max-sm:hidden">使用帮助</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="resource-dialog" onOpenAutoFocus={focusHeading}>
        <Heading
          title="使用帮助"
          icon={BookOpen}
          hint="从 GitHub 文件获取 CDN 链接"
        />
        <div className="guide-body">
          <ol className="steps">
            <li>
              <strong>复制文件链接</strong>
              <p>在公开仓库中打开文件，复制地址栏链接或 Raw 链接。</p>
            </li>
            <li>
              <strong>转换链接</strong>
              <p>粘贴到首页输入框，按回车或点击「转换链接」。</p>
            </li>
            <li>
              <strong>选择节点并复制</strong>
              <p>可先测速，再点击目标节点右侧的复制按钮。</p>
            </li>
          </ol>
          <div className="sample-links">
            <div>
              <img src="/github.svg" className="github" alt="GitHub" />
              <code>{example.replace("https://", "")}</code>
            </div>
            <div>
              <ArrowDown />
              <Separator />
            </div>
            <div>
              <Zap fill="currentColor" />
              <code>{routes[0][1] + convert(example)}</code>
            </div>
          </div>
          <h3>常见问题</h3>
          <Accordion type="single" collapsible>
            {questions.map(([Icon, q, a]) => (
              <AccordionItem value={q} key={q}>
                <AccordionTrigger className="items-center gap-2.5">
                  <Icon aria-hidden="true" />
                  {q}
                </AccordionTrigger>
                <AccordionContent>
                  <p>{a}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
        <div className="guide-actions">
          <TryExample onConvert={onConvert} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
