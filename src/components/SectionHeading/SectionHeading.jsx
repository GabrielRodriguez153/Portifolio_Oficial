const SectionHeading = ({ eyebrow, title, description }) => {
  return (
    <div className="mx-auto mb-12 max-w-2xl text-center md:mb-16">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-orange-500">
        {eyebrow}
      </p>
      <h2 className="mb-4 text-3xl font-bold text-gray-900 md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-gray-600 md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;
