import { useEffect, useState } from "react";
import { FiArrowRight, FiMessageCircle } from "react-icons/fi";
import ImageHero from "../../assets/HomeLogo.svg";

const ROLE = "Desenvolvedor Full-Stack";

const highlights = [
  { value: "1+", label: "ano construindo software" },
  { value: "3", label: "projetos em destaque" },
  { value: "20+", label: "tecnologias no dia a dia" },
];

const Hero = () => {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (media.matches) {
      setDisplayText(ROLE);
      return;
    }

    let index = 0;
    let timeoutId;

    const type = () => {
      index += 1;
      setDisplayText(ROLE.slice(0, index));

      if (index < ROLE.length) {
        timeoutId = setTimeout(type, 70);
      }
    };

    timeoutId = setTimeout(type, 350);
    return () => clearTimeout(timeoutId);
  }, []);

  return (
    <section
      id="início"
      className="gradient-bg relative flex min-h-screen items-center overflow-hidden pt-28 pb-16 text-white"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="animate-pulse-slow absolute top-1/4 -left-10 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl"></div>
        <div className="animate-pulse-slow animation-delay-2000 absolute right-0 bottom-1/4 h-72 w-72 rounded-full bg-blue-400/20 blur-3xl"></div>
        <div className="animate-pulse-slow animation-delay-4000 absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-300/10 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto grid items-center gap-14 px-6 lg:grid-cols-2">
        <div className="animate-fadeIn mx-auto max-w-xl text-center lg:mx-0 lg:text-left">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-white/90">
            <span className="h-2 w-2 rounded-full bg-green-400 animate-pulse"></span>
            Disponível para projetos
          </p>

          <p className="mb-3 text-lg font-light tracking-wide text-white/75">
            Olá, eu sou
          </p>

          <h1 className="mb-4 text-4xl leading-tight font-bold sm:text-5xl lg:text-6xl">
            Gabriel <span className="gradient-text">Henrique</span>
          </h1>

          <h2
            aria-label={ROLE}
            className="mb-6 flex min-h-12 items-center justify-center text-2xl font-semibold sm:text-3xl lg:justify-start lg:text-4xl"
          >
            <span className="gradient-text" aria-hidden="true">
              {displayText}
            </span>
            <span className="typewriter-caret" aria-hidden="true">
              |
            </span>
          </h2>

          <p className="mx-auto mb-8 max-w-lg text-base leading-relaxed text-white/85 lg:mx-0 lg:text-lg">
            Transformo ideias em soluções digitais com código limpo, interfaces
            responsivas e atenção à performance. Vamos criar algo incrível
            juntos?
          </p>

          <div className="mb-10 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
            <a
              href="#projetos"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-7 py-3.5 font-semibold text-white shadow-lg transition duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-xl"
            >
              Ver projetos
              <FiArrowRight className="text-lg" aria-hidden="true" />
            </a>
            <a
              href="#contato"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/70 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white hover:text-blue-950"
            >
              Vamos conversar
              <FiMessageCircle className="text-lg" aria-hidden="true" />
            </a>
          </div>

          <dl className="mx-auto grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6 lg:mx-0">
            {highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-xl font-bold text-white sm:text-2xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-white/65 sm:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="animate-float flex justify-center">
          <div className="relative">
            <div
              className="absolute -inset-4 rounded-3xl bg-gradient-to-br from-orange-500 to-blue-500 opacity-30 blur-2xl"
              aria-hidden="true"
            ></div>
            <img
              src={ImageHero}
              alt="Ilustração de Gabriel Henrique, desenvolvedor full-stack"
              className="relative z-10 h-auto w-72 object-contain drop-shadow-2xl sm:w-80 lg:w-96"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
