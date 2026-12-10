# sol-skills

Solana 生态 Agent Skills 仓库。每个技能一个目录 + `SKILL.md`（[Agent Skills](https://agentskills.io/specification) / [skills.sh](https://skills.sh)）。

## 安装到 Agent

把技能装进 Cursor / Claude / OpenClaw 等：

```bash
# 交互选择技能与 Agent
npx skills add bridgehsu/sol-skills

# 只装一个到 Cursor
npx skills add bridgehsu/sol-skills --skill coingecko -a cursor
```

仓库需已推到 GitHub；CLI 会扫描 `skills/*/SKILL.md`。默认交互勾选，不会静默装全部。

## 结构

```text
sol-skills/
└── skills/
    └── coingecko/
        └── SKILL.md
```

正文只维护 **`skills/<slug>/SKILL.md`**。

## 新增技能

1. 新建 `skills/<slug>/SKILL.md`（`name` 与目录名一致，小写 + 连字符）
2. frontmatter 必填 `name`、`description`（写清做什么、何时用）
3. 提交并推送到 GitHub

## 打 tag

工作区干净时，按 `package.json` 的 `version` 打 annotated tag 并推送：

```bash
pnpm tag              # 例如 version 0.0.1 → v0.0.1
pnpm tag 0.0.2        # 指定版本（会写回 package.json 并提交）
pnpm tag --dry-run    # 只预览
pnpm tag --no-push    # 只本地打 tag
```
