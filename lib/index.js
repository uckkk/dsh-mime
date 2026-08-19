// dsh-mime — MIME 类型查询（DeepSeek Harness）。纯 Node。
import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "MIME 类型";
const inject = ["tools"];

const EXT_TO_MIME = {
  ".html": "text/html", ".htm": "text/html", ".css": "text/css", ".js": "text/javascript", ".mjs": "text/javascript",
  ".json": "application/json", ".xml": "application/xml", ".pdf": "application/pdf", ".zip": "application/zip",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
  ".svg": "image/svg+xml", ".ico": "image/x-icon", ".avif": "image/avif",
  ".mp3": "audio/mpeg", ".wav": "audio/wav", ".ogg": "audio/ogg", ".m4a": "audio/mp4",
  ".mp4": "video/mp4", ".webm": "video/webm", ".mov": "video/quicktime",
  ".txt": "text/plain", ".md": "text/markdown", ".csv": "text/csv",
  ".woff": "font/woff", ".woff2": "font/woff2", ".ttf": "font/ttf", ".otf": "font/otf",
  ".wasm": "application/wasm", ".gz": "application/gzip", ".tar": "application/x-tar",
};

const MIME_TO_EXT = {};
for (const [ext, mime] of Object.entries(EXT_TO_MIME)) { if (!MIME_TO_EXT[mime]) MIME_TO_EXT[mime] = ext; }

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "mime_lookup",
    description: "根据文件扩展名或文件名查询 MIME 类型。`name` 传文件名/扩展名（如 logo.png 或 .png）。",
    parameters: { name: { type: "string", required: true, description: "文件名或扩展名。" } },
    output: { schema: { type: "object", additionalProperties: false, properties: { mime: { type: "string", required: true } } }, render: (_a, v) => [{ type: "text", text: v.mime }] },
    execute: async (args) => {
      const s = String(args.name).toLowerCase();
      const ext = s.startsWith(".") ? s : "." + s.split(".").pop();
      return { mime: EXT_TO_MIME[ext] || "application/octet-stream" };
    },
  }));

  ctx.tools.register(defineTool({
    name: "mime_extension",
    description: "根据 MIME 类型查询常用文件扩展名。`mime` 传 MIME 类型（如 image/png）。",
    parameters: { mime: { type: "string", required: true, description: "MIME 类型。" } },
    output: { schema: { type: "object", additionalProperties: false, properties: { extension: { type: "string", required: true } } }, render: (_a, v) => [{ type: "text", text: v.extension }] },
    execute: async (args) => ({ extension: MIME_TO_EXT[String(args.mime).toLowerCase()] || "未知" }),
  }));
}

export { apply, inject, name };
