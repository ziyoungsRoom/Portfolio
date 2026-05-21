export type SkillCategory = {
  label: string;
  items: string[];
};

// Spec §7 — categories and order preserved verbatim.
export const skills: SkillCategory[] = [
  { label: "Core", items: ["TypeScript", "JavaScript", "HTML5", "CSS"] },
  { label: "Framework", items: ["React", "Next.js", "React Native"] },
  {
    label: "State / Form",
    items: ["Tanstack Query", "React Hook Form", "zod", "Redux"],
  },
  { label: "Styling", items: ["Tailwind CSS", "Styled Components"] },
  { label: "Quality", items: ["Jest", "MSW"] },
  { label: "Tools", items: ["Git", "Notion", "Figma"] },
];
