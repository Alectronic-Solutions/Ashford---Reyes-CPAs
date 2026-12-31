/** The first thing on every page: this is a sample site for a firm that does not exist. */
export function DemoNotice() {
  return (
    <aside aria-label="About this site" className="bg-bg px-5 py-2 text-center text-small text-ink">
      Ashford and Reyes is a fictional firm. This is a demo site by{' '}
      <a href="https://alectronicsolutions.com" className="font-medium underline decoration-accent decoration-2 underline-offset-4">
        Alectronic Solutions
      </a>
      .
    </aside>
  );
}
