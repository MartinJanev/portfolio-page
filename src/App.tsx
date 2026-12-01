import { ErrorBoundary } from "./components/ErrorBoundary";
import { Sidebar } from "./components/Sidebar";
import { About } from "./components/sections/About";
import { Experience } from "./components/sections/Experience";
import { Research } from "./components/sections/Research";
import { Projects } from "./components/sections/Projects";
import { Volunteering } from "./components/sections/Volunteering";

export default function App() {
  return (
    <ErrorBoundary>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-md focus:shadow-lg"
      >
        Skip to main content
      </a>
      <div className="mx-auto min-h-screen max-w-6xl px-6 lg:flex lg:gap-16 lg:px-12">
        <Sidebar />
        <main id="main-content" className="min-w-0 lg:flex-1 lg:py-8">
          <About />
          <Experience />
          <Research />
          <Projects />
          <Volunteering />
          <footer
            className="py-12 text-sm"
            style={{ color: "var(--text-muted)" }}
          >
            © {new Date().getFullYear()} Martin Janev
          </footer>
        </main>
      </div>
    </ErrorBoundary>
  );
}
