"use client";

import { useEffect, useState } from "react";
import { FiArrowDown, FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import Sculpture from "./Sculpture";
import { contact } from "@/data/portfolio";

const localTime = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Dhaka",
  hour: "2-digit",
  minute: "2-digit",
});

function Location() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(localTime.format(new Date()));
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="location label">
      <span className="signal" /> Dhaka, Bangladesh
      {time && <span className="clock">{time}</span>}
    </p>
  );
}

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="name">
      <div className="intro">
        <Location />
        <h1 id="name">Mahmudul<br />Hasan Anabil<span>.</span></h1>
        <p className="intro-copy">
          <strong>Full-stack web developer</strong> working with React and
          Node.js, exploring AI and the Internet of Things.
        </p>
        <div className="hero-actions">
          <a className="pill primary" href="#projects">
            View my work <FiArrowDown />
          </a>
          <div className="socials">
            <a className="icon-button" href={contact.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FiGithub /></a>
            <a className="icon-button" href={contact.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FiLinkedin /></a>
            <a className="icon-button" href={`mailto:${contact.email}`} aria-label="Email Anabil"><FiMail /></a>
          </div>
        </div>
      </div>
      <Sculpture />
    </section>
  );
}
