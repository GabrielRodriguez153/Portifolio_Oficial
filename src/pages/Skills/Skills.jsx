import { useState } from "react";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { skillsData } from "../../data/skillsData";

const categoryConfig = {
  all: {
    label: "Todas",
    gradient: "from-orange-500 to-red-500",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
    textColor: "text-orange-700",
  },
  frontend: {
    label: "Frontend",
    gradient: "from-blue-500 to-cyan-500",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
    textColor: "text-blue-700",
  },
  backend: {
    label: "Backend",
    gradient: "from-green-500 to-emerald-500",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
    textColor: "text-green-700",
  },
  database: {
    label: "Banco de Dados",
    gradient: "from-purple-500 to-violet-500",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
    textColor: "text-purple-700",
  },
  tools: {
    label: "Ferramentas",
    gradient: "from-amber-500 to-orange-500",
    bgColor: "bg-amber-50",
    borderColor: "border-amber-200",
    textColor: "text-amber-700",
  },
};

const categoryOrder = ["frontend", "backend", "database", "tools"];

const countByCategory = (key) =>
  key === "all"
    ? skillsData.length
    : skillsData.filter((skill) => skill.category === key).length;

const SkillCard = ({ skill, progressClass }) => {
  const Icon = skill.icon;

  return (
    <article className="rounded-2xl border border-white/80 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gray-50">
          <Icon className={`text-2xl ${skill.iconColor}`} aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="font-semibold text-gray-900">{skill.title}</h3>
          <p className="truncate text-sm text-gray-500">{skill.description}</p>
        </div>
      </div>

      <div className="mb-3">
        <div className="mb-1.5 flex items-center justify-between text-xs font-semibold tracking-wide text-gray-500 uppercase">
          <span>Nível</span>
          <span className="text-sm text-gray-900">{skill.level}%</span>
        </div>
        <div
          className="h-2.5 overflow-hidden rounded-full bg-gray-200"
          role="meter"
          aria-valuenow={skill.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Nível em ${skill.title}`}
        >
          <div
            className={`skill-bar h-full rounded-full bg-gradient-to-r ${progressClass}`}
            style={{ width: `${skill.level}%` }}
          ></div>
        </div>
      </div>

      <p className="text-sm leading-relaxed text-gray-600">{skill.details}</p>
    </article>
  );
};

const Skills = () => {
  const [activeFilter, setActiveFilter] = useState("all");

  const groups = categoryOrder
    .filter((key) => activeFilter === "all" || activeFilter === key)
    .map((key) => ({
      key,
      config: categoryConfig[key],
      skills: skillsData.filter((skill) => skill.category === key),
    }))
    .filter((group) => group.skills.length > 0);

  return (
    <section
      id="skills"
      className="bg-gradient-to-br from-blue-50 to-orange-50 py-20 md:py-28"
    >
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Skills"
          title="Minhas skills"
          description="Tecnologias e ferramentas que uso para tirar um produto do rascunho e colocar no ar."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {Object.entries(categoryConfig).map(([key, config]) => {
            const isActive = activeFilter === key;

            return (
              <button
                key={key}
                type="button"
                onClick={() => setActiveFilter(key)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? `bg-gradient-to-r ${config.gradient} text-white shadow-md`
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-200 hover:text-orange-600"
                }`}
              >
                {config.label}
                <span className={`ml-2 ${isActive ? "text-white/80" : "text-gray-400"}`}>
                  {countByCategory(key)}
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-8">
          {groups.map((group) => (
            <div
              key={group.key}
              className={`rounded-3xl border p-5 shadow-sm md:p-6 ${group.config.bgColor} ${group.config.borderColor}`}
            >
              <div className="mb-5 flex items-center gap-3">
                <span
                  className={`h-8 w-1.5 rounded-full bg-gradient-to-b ${group.config.gradient}`}
                  aria-hidden="true"
                ></span>
                <h3 className={`text-xl font-bold md:text-2xl ${group.config.textColor}`}>
                  {group.config.label}
                </h3>
                <span className="rounded-full border border-white bg-white px-2.5 py-0.5 text-xs font-medium text-gray-500">
                  {group.skills.length}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {group.skills.map((skill) => (
                  <SkillCard
                    key={`${activeFilter}-${skill.id}`}
                    skill={skill}
                    progressClass={group.config.gradient}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
