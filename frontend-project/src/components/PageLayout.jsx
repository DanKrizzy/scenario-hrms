import Topnavbar from "./Topnavbar";

const PageLayout = ({ title, description, children }) => {
  return (
    <div className="min-h-screen bg-slate-50 lg:pl-72">
      <Topnavbar />
      <main className="mx-auto w-full max-w-6xl px-3 py-6 sm:px-4 sm:py-8 lg:px-8">
        {(title || description) && (
          <header className="mb-8">
            {title && (
              <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
                {title}
              </h1>
            )}
            {description && (
              <p className="mt-1 text-sm text-slate-600">{description}</p>
            )}
          </header>
        )}
        {children}
      </main>
    </div>
  );
};

export default PageLayout;
