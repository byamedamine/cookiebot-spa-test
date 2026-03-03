import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="page">
      <section className="hero">
        <h1>Cookiebot SPA Bug Reproduction</h1>
        <p>
          This is a <strong>React Single-Page Application</strong> built to
          reproduce the JavaScript error that occurs when a user clicks
          "Change your consent" on the Cookie Declaration page after saving
          their consent via the Cookiebot banner.
        </p>
        <p className="muted">
          The bug happens <em>only</em> in SPAs because client-side navigation
          doesn't trigger a full page reload, so the Cookiebot declaration
          script fails to re-initialize properly.
        </p>
      </section>

      <section className="steps-card">
        <h2>🐛 Bug Reproduction Steps</h2>
        <ol>
          <li>
            Open this site in <strong>Incognito / Private mode</strong> (or
            clear cookies first).
          </li>
          <li>
            When the Cookiebot consent banner appears, click{" "}
            <code>Allow all cookies</code> or toggle categories and hit{" "}
            <code>Save my preferences</code>.
          </li>
          <li>
            Click the{" "}
            <Link to="/cookie-declaration">Cookie Declaration</Link> link in
            the nav bar — <strong>do NOT hard-refresh</strong>, this must be a
            client-side navigation.
          </li>
          <li>
            Open <strong>DevTools → Console</strong> (F12).
          </li>
          <li>
            Click the <code>Change your consent</code> button rendered by
            Cookiebot at the bottom of the declaration.
          </li>
          <li>
            Observe the <strong>JavaScript error</strong> in the console.
          </li>
        </ol>
      </section>

      <section className="info-box">
        <strong>Why SPA only?</strong> In a traditional multi-page site, navigating
        to the declaration page triggers a full page load which re-executes
        all scripts from scratch. In a SPA, React Router handles navigation
        in-browser — the Cookiebot declaration script is injected dynamically
        into an already-running page, and its internal state conflicts with the
        banner script that was initialized on the first load.
      </section>
    </div>
  );
}