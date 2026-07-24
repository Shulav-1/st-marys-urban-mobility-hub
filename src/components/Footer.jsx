export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          St Mary's Urban Mobility Hub — a CPS4006 coursework project.
          Live service data via the TfL Open Data API. Not for live
          travel decisions.
        </p>
        <p className="footer__meta">Built with React · {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
