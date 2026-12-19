"use client";

import { useTranslations } from "next-intl";
import { SkillTag } from "../Projects/SkillTag";

export function Skills() {
  const t = useTranslations("skills");

  const groups = t.raw("groups") as {
    title: string;
    subgroups?: { label: string; skills: string[] }[];
    skills?: string[];
    description?: string;
  }[];
  const learningSkills = t.raw("learning") as string[];

  return (
    <div className="space-y-6">
      <h3 className="text-accent-green text-sm">{t("title")}</h3>
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="text-accent-amber text-sm mb-3">{group.title}</h3>
          {group.subgroups?.map((subgroup) => (
            <div key={subgroup.label} className="mb-3">
              <p className="text-text-primary text-sm mb-2">{subgroup.label}</p>
              <div className="flex flex-wrap gap-2">
                {subgroup.skills.map((skill) => (
                  <SkillTag key={skill} label={skill} />
                ))}
              </div>
            </div>
          ))}
          {group.skills && (
            <div className="flex flex-wrap gap-2 mb-3">
              {group.skills.map((skill) => (
                <SkillTag key={skill} label={skill} />
              ))}
            </div>
          )}
          {group.description && (
            <p className="text-sm leading-relaxed">{group.description}</p>
          )}
        </div>
      ))}
      <div>
        <h3 className="text-accent-amber text-sm mb-3">{t("learningTitle")}</h3>
        <div className="flex flex-wrap gap-2">
          {learningSkills.map((skill) => (
            <SkillTag key={skill} label={skill} />
          ))}
        </div>
      </div>
    </div>
  );
}
