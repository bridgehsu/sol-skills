# sol-skills

Solana 生态 Agent Skills 仓库。每个技能一个目录 + `SKILL.md`（[Agent Skills](https://agentskills.io/specification) / [skills.sh](https://skills.sh)）。

同时支持两种用法：

| 方式 | 用途 | 怎么用 |
| --- | --- | --- |
| **A. Agent 安装** | Cursor / Claude / OpenClaw 等 | `npx skills add bridgehsu/sol-skills`（可加 `--skill <id>`） |
| **B. 商店 catalog** | solskills.com 文本技能正文 | `pnpm`/`npm` 依赖本仓，调用 `@sol-skills/skills` API |

正文只维护 **`skills/<slug>/SKILL.md`**，不要再写大 JSON。

## 结构

```text
sol-skills/
├── skills/
│   └── coingecko/
│       └── SKILL.md
├── scripts/gen-catalog.mjs
├── src/
│   ├── catalog.generated.ts   # pnpm gen 生成
│   └── index.ts
└── _legacy/json/              # 旧 JSON 归档（勿作主源）
```

## A. 装进 Agent（skills.sh）

```bash
# 交互选择技能与 Agent
npx skills add bridgehsu/sol-skills

# 只装一个到 Cursor
npx skills add bridgehsu/sol-skills --skill coingecko -a cursor
```

仓库需已推到 GitHub；CLI 会扫描 `skills/*/SKILL.md`。

## B. 给商店用（npm / git 依赖）

```json
"@sol-skills/skills": "github:bridgehsu/sol-skills#v0.1.0"
```

```ts
import {
  listPackagedSkillIds,
  getPackagedSkillDoc,
  getPackagedSkillMarkdown,
} from "@sol-skills/skills";
```

本地刷新 catalog：

```bash
pnpm gen
```

## 新增技能

1. 新建 `skills/<slug>/SKILL.md`（`name` 与目录名一致，小写 + 连字符）
2. frontmatter 必填 `name`、`description`（写清做什么、何时用）
3. `pnpm gen`
4. 提交；需要商店引用时打 tag 并 bump 前端依赖

## 旧 JSON

`_legacy/json/` 保留迁移前的源文件，仅供对照，不再作为运行时输入。
