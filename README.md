# Dify Survey

面向非技术同学的 AI 基础认知问卷站点，支持：

- 匿名答题（无需登录）
- 提交后立即展示正确答案与解析
- 统计页查看整体分数分布、选项统计与开放题反馈

## Tech Stack

- Next.js (App Router)
- Vercel Blob（可选）/ 本地 JSON 存储（开发模式）

## Local Development

```bash
npm install
npm run dev
```

环境变量参考 `.env.example`：

- `APP_URL`
- `BLOB_READ_WRITE_TOKEN`（可选，部署到 Vercel 时建议配置）

## Routes

- `/` 问卷答题页
- `/result/[id]` 提交后个人结果页（含答案解析）
- `/stats` 聚合统计页
