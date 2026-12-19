import { FiArrowUp, FiArrowUpRight } from "react-icons/fi";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Profile from "@/components/Profile";
import { contact } from "@/data/portfolio";

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip-link">Skip to content</a>
      <Header />
      <main className="wrap" id="main">
        <Hero />
        <Projects />
        <Profile />
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Let’s talk<span>.</span></h2>
          <a href={`mailto:${contact.email}`} className="email">
            {contact.email} <FiArrowUpRight />
          </a>
          <div className="footer-row">
            <small>© {new Date().getFullYear()} Mahmudul Hasan Anabil</small>
            <a href={contact.github} target="_blank" rel="noreferrer">GitHub <FiArrowUpRight /></a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">LinkedIn <FiArrowUpRight /></a>
            <a href="#top">Back to top <FiArrowUp /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
