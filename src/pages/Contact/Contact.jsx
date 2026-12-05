import emailjs from "@emailjs/browser";
import { useState } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { HiOutlineLocationMarker, HiOutlineMail, HiOutlinePhone } from "react-icons/hi";
import SectionHeading from "../../components/SectionHeading/SectionHeading";

const EMAILJS = {
  serviceId: "service_te6btmh",
  templateId: "template_lsd3cad",
  publicKey: "2tFmtr9gTxC4bne5i",
};

const fieldClass =
  "w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/15 disabled:cursor-not-allowed disabled:opacity-60";

const contactInfo = [
  {
    icon: HiOutlineMail,
    title: "E-mail",
    value: "gabrodriguez153@gmail.com",
    href: "mailto:gabrodriguez153@gmail.com",
  },
  {
    icon: HiOutlinePhone,
    title: "Telefone",
    value: "(13) 99695-2931",
    href: "tel:+5513996952931",
  },
  {
    icon: HiOutlineLocationMarker,
    title: "Localização",
    value: "Registro, SP - Brasil",
  },
];

const socialLinks = [
  {
    icon: FaLinkedinIn,
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/gabrielhrodriguez/",
  },
  {
    icon: FaGithub,
    label: "GitHub",
    url: "https://github.com/GabrielRodriguez153",
  },
];

const Contact = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isLoading) return;

    setIsLoading(true);
    setStatus(null);

    const data = new FormData(event.currentTarget);
    const formData = {
      name: data.get("name"),
      email: data.get("email"),
      subject: data.get("subject"),
      message: data.get("message"),
      date: new Date().toLocaleString("pt-BR"),
    };

    try {
      await emailjs.send(
        EMAILJS.serviceId,
        EMAILJS.templateId,
        formData,
        EMAILJS.publicKey
      );

      setStatus({
        type: "success",
        text: "Mensagem enviada. Vou retornar em breve.",
      });
      event.currentTarget.reset();
    } catch (error) {
      console.error("Erro ao enviar email:", error);
      setStatus({
        type: "error",
        text: "Não consegui enviar agora. Tente de novo ou me chame direto no e-mail.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section
      id="contato"
      className="bg-gradient-to-br from-blue-50 to-orange-50 py-20 md:py-28"
    >
      <div className="container mx-auto px-6">
        <SectionHeading
          eyebrow="Contato"
          title="Entre em contato"
          description="Tem um projeto, uma vaga ou uma ideia? Me conta o contexto que eu respondo."
        />

        <div className="grid items-start gap-8 lg:grid-cols-2">
          <form
            onSubmit={handleSubmit}
            className="space-y-5 rounded-3xl bg-white p-6 shadow-lg sm:p-8"
          >
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-gray-700">
                Nome
              </label>
              <input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                disabled={isLoading}
                placeholder="Seu nome"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-medium text-gray-700">
                E-mail
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                disabled={isLoading}
                placeholder="seu@email.com"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="subject" className="mb-2 block text-sm font-medium text-gray-700">
                Assunto
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                disabled={isLoading}
                placeholder="Sobre o que vamos falar?"
                className={fieldClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-gray-700">
                Mensagem
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                disabled={isLoading}
                placeholder="Conta um pouco do projeto, prazo e o que você precisa."
                className={fieldClass}
              ></textarea>
            </div>

            {status && (
              <p
                role="status"
                className={`rounded-xl border px-4 py-3 text-sm ${
                  status.type === "success"
                    ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {status.text}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="w-full cursor-pointer rounded-xl bg-orange-500 py-3.5 font-semibold text-white shadow-lg transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Enviando..." : "Enviar mensagem"}
            </button>
          </form>

          <div className="rounded-3xl bg-white p-6 shadow-lg sm:p-8">
            <h3 className="mb-6 text-2xl font-bold text-gray-900">
              Informações de contato
            </h3>

            <ul className="space-y-4">
              {contactInfo.map((info) => {
                const Icon = info.icon;
                const content = (
                  <>
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-500/10 text-orange-500">
                      <Icon className="text-xl" aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-semibold text-gray-900">
                        {info.title}
                      </span>
                      <span className="block text-gray-600 break-words">
                        {info.value}
                      </span>
                    </span>
                  </>
                );

                return (
                  <li key={info.title}>
                    {info.href ? (
                      <a
                        href={info.href}
                        className="flex items-start gap-4 rounded-2xl p-2 transition hover:bg-orange-50"
                      >
                        {content}
                      </a>
                    ) : (
                      <div className="flex items-start gap-4 p-2">{content}</div>
                    )}
                  </li>
                );
              })}
            </ul>

            <div className="mt-8 border-t border-gray-100 pt-6">
              <h4 className="mb-4 font-semibold text-gray-900">Redes sociais</h4>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-3 font-medium text-gray-700 transition hover:bg-orange-500 hover:text-white"
                    >
                      <Icon aria-hidden="true" />
                      {social.label}
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
