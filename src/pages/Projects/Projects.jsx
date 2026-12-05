import { useState } from "react";
import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";
import SectionHeading from "../../components/SectionHeading/SectionHeading";
import { projectsData } from "../../data/projectsData";

const filters = ["Todos", ...new Set(projectsData.map((project) => project.category))];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");

  const projects =
    activeCategory === "Todos"
      ? projectsData
      : projectsData.filter((project) => project.category === activeCategory);

  return (
    <section id="projetos" className="bg-white py-20 md:py-28">
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Projetos"
          title="Meus projetos"
          description="Uma seleção do que construí até aqui. Cada um resolveu um problema concreto, do sensor no campo até a interface no navegador."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {filters.map((filter) => {
            const isActive = activeCategory === filter;
            const count =
              filter === "Todos"
                ? projectsData.length
                : projectsData.filter((project) => project.category === filter)
                    .length;

            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveCategory(filter)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full px-4 py-2 text-sm font-semibold transition duration-300 ${
                  isActive
                    ? "bg-gray-900 text-white shadow-md"
                    : "border border-gray-200 bg-white text-gray-700 hover:border-orange-200 hover:text-orange-600"
                }`}
              >
                {filter}
                <span className={`ml-2 ${isActive ? "text-white/70" : "text-gray-400"}`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.id}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className={`relative h-36 bg-gradient-to-br ${project.gradient}`}>
                  <div
                    className="absolute inset-0 opacity-25"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle, white 1.2px, transparent 1.2px)",
                      backgroundSize: "16px 16px",
                    }}
                    aria-hidden="true"
                  ></div>
                  <div className="relative flex h-full flex-col justify-between p-5">
                    <span className="self-end rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-gray-800">
                      {project.category}
                    </span>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/40 backdrop-blur-sm transition duration-300 group-hover:scale-105">
                      <Icon className="text-2xl text-white" aria-hidden="true" />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="mb-3 text-xl font-bold text-balance text-gray-900 transition-colors group-hover:text-orange-600">
                    {project.title}
                  </h3>
                  <p className="mb-5 text-sm leading-relaxed text-gray-600">
                    {project.description}
                  </p>

                  <ul className="mb-6 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full bg-gray-100 px-2.5 py-1 text-xs font-medium text-gray-700"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex gap-3 border-t border-gray-100 pt-4">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-900 transition hover:border-gray-900 hover:bg-gray-900 hover:text-white"
                      >
                        <FaGithub aria-hidden="true" />
                        Código
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
                      >
                        <FiExternalLink aria-hidden="true" />
                        Demo
                      </a>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;
