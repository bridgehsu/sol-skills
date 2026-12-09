export {
  PACKAGED_SKILL_DOCS,
  PACKAGED_SKILL_IDS,
  type PackagedSkillDoc,
} from "./catalog.generated";

import {
  PACKAGED_SKILL_DOCS,
  PACKAGED_SKILL_IDS,
  type PackagedSkillDoc,
} from "./catalog.generated";

/** 列出包内全部文本技能 id */
export const listPackagedSkillIds = (): string[] => [...PACKAGED_SKILL_IDS];

/** 按 id 取文档；不存在返回 null */
export const getPackagedSkillDoc = (
  id: string | null | undefined
): PackagedSkillDoc | null => {
  if (!id) return null;
  const key = id.trim();
  return PACKAGED_SKILL_DOCS[key] ?? null;
};

/** 详情页用 Markdown（优先正文） */
export const getPackagedSkillMarkdown = (
  id: string | null | undefined
): string | null => {
  const doc = getPackagedSkillDoc(id);
  return doc?.markdown || doc?.raw || null;
};
