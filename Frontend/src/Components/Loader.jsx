const BARS = 44;

const Loader = () => (
  <div
    aria-hidden="true"
    className="pointer-events-none fixed inset-0 z-50 flex bg-cream"
  >
    {Array.from({ length: BARS }, (_, i) => (
      <span
        key={i}
        className="loader-bar h-full flex-1 bg-bg"
        style={{ animationDelay: `${500 + i * 22}ms` }}
      />
    ))}
  </div>
);

export default Loader;
