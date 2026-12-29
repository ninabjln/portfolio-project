import React from "react";
import styled from "styled-components";
interface projectsItems {
  number: string;
  title: string;
  description: string;
  gitHub: string;
}
const projects: projectsItems[] = [
  {
    number: "05",
    title: "React Hook Form",
    description: "practicing react hook by creating asimple form.",
    gitHub:
      "https://github.com/ninabjln/React-Projects/tree/main/Project-05-react-hook-form",
  },
  {
    number: "04",
    title: "Accordion Menu",
    description: "simple practice by creating accordion menu.",
    gitHub:
      "https://github.com/ninabjln/React-Projects/tree/main/Project-04-accordion-menu",
  },
  {
    number: "03",
    title: "User Regestration",
    description: "simple practice for working with form and regestrations.",
    gitHub:
      "https://github.com/ninabjln/React-Projects/tree/main/Project-03-user-regestration-form",
  },
  {
    number: "02",
    title: "TODO List",
    description: "simple TODO List for practicing useRef and useState.",
    gitHub:
      "https://github.com/ninabjln/React-Projects/tree/main/Project-02-todo-list",
  },
  {
    number: "01",
    title: "Basic Chatbot",
    description:
      "simple Chatbot for practicing useEffects and other react hooks.",
    gitHub:
      "https://github.com/ninabjln/React-Projects/tree/main/Project-02-todo-list",
  },
];

const ProjectsFolder = () => {
  return (
    <StyledWrapper>
      <div className="folders">
        {projects.map(({ number, title, description, gitHub }) => (
          <div className="folder" key={number}>
            <input
              type="checkbox"
              className="folder__toggle"
              id={`folder-${number}`}
              aria-label={`Open ${title} folder`}
            />

            <label
              className="folder__shape"
              htmlFor={`folder-${number}`}
            >
              <span className="folder__back" />
              <span className="folder__front" />
            </label>

            <div className="folder__paper">
              <p>{description}</p>

              <a
                href={gitHub}
                target="_blank"
                rel="noopener noreferrer"
              >
                See the code ↗
              </a>
            </div>

            <label
              className="folder__meta"
              htmlFor={`folder-${number}`}
            >
              <span className="folder__number">
                Project {number}
              </span>

              <h2 className="folder__title">{title}</h2>
            </label>
          </div>
        ))}
      </div>
    </StyledWrapper>
  );
};
const StyledWrapper = styled.div`
  .folders {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 60px 35px;
  padding: 60px 20px;
}

.folder {
  --folder-back-1: #252525;
  --folder-back-2: #252525;
  --folder-front-1: #545454;
  --folder-front-2: #cfcfcf;
  --folder-edge: #545454;

  --paper: #f5efc6;
  --ink: #2a2520;
  --ink-soft: #7c736a;

  --radius: 14px;
  --ease: cubic-bezier(0.22, 0.61, 0.36, 1);

  position: relative;
  width: 250px;
  padding-top: 40px;
  isolation: isolate;
  color: var(--ink);
}

.folder__toggle {
  position: absolute;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}

/* Folder shape */

.folder__shape {
  position: relative;
  display: block;
  width: 100%;
  aspect-ratio: 5 / 4;
  cursor: pointer;
}

.folder__back {
  position: absolute;
  inset: 14% 0 0;

  background: linear-gradient(
    135deg,
    var(--folder-back-1),
    var(--folder-back-2)
  );

  border-radius: 4px var(--radius) var(--radius) var(--radius);

  box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4);
}

.folder__back::before {
  content: "";
  position: absolute;
  top: -13%;
  left: 0;

  width: 46%;
  height: 16%;

  background: linear-gradient(
    135deg,
    var(--folder-back-1),
    var(--folder-back-2)
  );

  border-radius: 6px 6px 0 0;
  clip-path: polygon(0 0, 82% 0, 100% 100%, 0 100%);
}

/* Paper */

.folder__paper {
  position: absolute;
  top: 25px;
  left: 7%;

  width: 86%;
  min-height: 135px;
  padding: 16px;
  box-sizing: border-box;

  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 12px;

  background: var(--paper);
  border-radius: 8px;

  box-shadow: 0 -3px 15px rgba(0, 0, 0, 0.15);

  z-index: 1;

  transform: translateY(65%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  transition:
    transform 0.45s var(--ease),
    opacity 0.3s var(--ease),
    visibility 0.45s;
}

.folder__paper p {
  font-family: "Roboto Slab", serif;
  margin: 0;
  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;
  color: #545454;
}

.folder__paper a {
  font-family: "Roboto Slab", serif;
  font-size: 14px;
  font-weight: 700;
  color: #545454;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.folder__paper a:hover {
  color: #c49a55;
}

/* Folder front */

.folder__front {
  position: absolute;
  inset: 38% 0 0;

  z-index: 2;

  background: linear-gradient(
    150deg,
    var(--folder-front-1),
    var(--folder-front-2)
  );

  border-radius: var(--radius);

  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, 0.55),
    0 -1px 0 var(--folder-edge),
    0 12px 20px -10px rgba(0, 0, 0, 0.35);

  transform-origin: bottom center;

  transition: transform 0.45s var(--ease);
}

.folder__front::after {
  content: "";
  position: absolute;
  inset: 0;

  border-radius: var(--radius);

  background: linear-gradient(
    120deg,
    rgba(255, 255, 255, 0.35),
    transparent 45%
  );

  pointer-events: none;
}

/* Project title and number */

.folder__meta {
  display: block;
  margin-top: 18px;
  font-weight: 500;
  text-align: center;
  cursor: pointer;
}

.folder__number {
  display: block;
  font-size: 18px;
  color: #545454;
}

.folder__title {
  margin: 4px 0 0;
  font-size: 18px;
  font-weight: 700;
  color: #252525;
}

/* CLICK TO OPEN */

.folder__toggle:checked ~ .folder__paper {
  transform: translateY(-45%);
  opacity: 1;
  visibility: visible;
  pointer-events: auto;
}

.folder__toggle:checked ~ .folder__shape .folder__front {
  transform: perspective(600px) rotateX(-20deg);
}

/* CLICK AGAIN TO CLOSE */

.folder__toggle:not(:checked) ~ .folder__paper {
  transform: translateY(65%);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
}

.folder__toggle:focus-visible ~ .folder__shape {
  outline: 2px solid #777;
  outline-offset: 5px;
  border-radius: 12px;
}
`;

export default ProjectsFolder;
