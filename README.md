# CDNLink

用 React、TypeScript、Vite 和 shadcn/ui 构建的中文 GitHub 静态文件链接转换器。无需后端或环境变量。

## 本地运行

建议使用 Node.js 24 或更高版本。运行 npm ci 安装依赖，npm run dev 启动开发服务。npm test 执行转换测试，npm run lint 检查代码，npm run build 构建到 dist，npm run preview 预览构建结果。

## 使用范围

- 公开仓库的文件页、Raw 文件地址和提交永久链接。支持 refs/heads 和 refs/tags，自动去除查询参数及行号。分支名包含斜杠时，请改用提交永久链接，避免分支和路径歧义。
- 转换示例   https://github.com/jquery/jquery/blob/3.7.1/dist/jquery.min.js → https://cdn.jsdelivr.net/gh/jquery/jquery@3.7.1/dist/jquery.min.js
- 在浏览器中拼接链接，不检查目标文件是否存在。最近 10 条保存在当前浏览器，可在历史记录中清除。
- 一键测速使用同一份公开的 jQuery 文件，计时包含下载过程。超时、请求被拦截或响应不匹配均显示不可用。各地区、运营商和时段的结果可能不同。
- 镜像由第三方维护。生产脚本建议固定到提交哈希并校验文件完整性。节点设置见 src/convert.ts，品牌图标来自 Simple Icons。

## 手动部署

将项目导入 Vercel，使用 Vite 预设，构建命令为 npm run build，输出目录为 dist。无需提交 node_modules 或 dist。
