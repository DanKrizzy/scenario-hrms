const Card = ({ title, children, className = "" }) => {
  return (
    <section
      className={`rounded-lg border border-slate-200 bg-white p-6 ${className}`}
    >
      {title && (
        <h2 className="mb-5 text-lg font-medium text-slate-900">{title}</h2>
      )}
      {children}
    </section>
  );
};

export default Card;
