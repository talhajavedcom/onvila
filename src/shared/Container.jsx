export default function Container({ children, className = '' }) {
  return (
    <div className={`mx-auto w-full max-w-7xl min-w-0 px-4 sm:px-6 md:px-8 lg:px-10 ${className}`}>
      {children}
    </div>
  );
}
