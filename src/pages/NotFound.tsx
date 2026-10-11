const NotFound = () => {
  return (
    <div className="min-h-[100dvh] flex items-center justify-center bg-paper px-5">
      <div className="text-center max-w-md">
        <p className="section-label mb-3">404</p>
        <h1 className="font-display text-4xl font-semibold text-ink mb-3">Page not found</h1>
        <p className="text-[#4a5560] mb-6">
          That route doesn&apos;t exist on this site.
        </p>
        <a href="/" className="btn-primary">
          Back home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
