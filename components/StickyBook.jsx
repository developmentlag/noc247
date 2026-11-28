import ScopingLink from './ScopingLink';

export default function StickyBook({ label = 'Book a scoping call' }) {
  return (
    <ScopingLink
      className="fixed bottom-4 right-4 z-50 inline-flex items-center gap-2 rounded-full bg-accent-500 px-5 py-3 text-sm font-semibold text-white shadow-hover transition hover:bg-accent-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 md:hidden"
    >
      {label}
    </ScopingLink>
  );
}
