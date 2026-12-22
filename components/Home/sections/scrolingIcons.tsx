import styled from "styled-components";
import {
  BsJavascript,
  BsFiletypeHtml,
  BsFiletypeScss,
  BsTypescript,
} from "react-icons/bs";
import { FaReact, FaPython, FaNodeJs } from "react-icons/fa";
import {
  RiNextjsFill,
  RiTailwindCssFill,
  RiPhpLine,
} from "react-icons/ri";
import {
  SiShadcnui,
  SiHono,
  SiDrizzle,
  SiNeon,
} from "react-icons/si";

const technologies = [
  { name: "JavaScript", icon: BsJavascript },
  { name: "HTML5", icon: BsFiletypeHtml },
  { name: "CSS3", icon: BsFiletypeScss },
  { name: "React.js", icon: FaReact },
  { name: "Next.js", icon: RiNextjsFill },
  { name: "TypeScript", icon: BsTypescript },
  { name: "Tailwind CSS", icon: RiTailwindCssFill },
  { name: "Shadcn UI", icon: SiShadcnui },
  { name: "Hono", icon: SiHono },
  { name: "Drizzle", icon: SiDrizzle },
  { name: "Neon", icon: SiNeon },
  { name: "Node.js", icon: FaNodeJs },
  { name: "Python", icon: FaPython },
  { name: "PHP", icon: RiPhpLine },
];

const ScrollingIcons: React.FC = () => {
  return (
    <StyledWrapper>
      <div className="marquee">
        <div className="marquee__inner">
          {technologies.map(({ name, icon: Icon }) => (
            <span className="technology" key={name}>
              <Icon className="icon" />
              {name}
            </span>
          ))}

          {technologies.map(({ name, icon: Icon }) => (
            <span className="technology" key={`duplicate-${name}`} aria-hidden="true">
              <Icon className="icon" />
              {name}
            </span>
          ))}
        </div>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  width: 100%;

  .marquee {
    width: 100%;
    height: 300px;
    overflow: hidden;

    mask-image: linear-gradient(
      to bottom,
      transparent,
      black 10%,
      black 90%,
      transparent
    );
  }

  .marquee__inner {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: max-content;
    animation: marquee 25s linear infinite;
  }

  .technology {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 10px;
    white-space: nowrap;
    padding: 10px 16px;
    color: #252525;
    font-size: 1.2rem;
  }

  .icon {
    font-size: 1.5rem;
    flex-shrink: 0;
  }

  @keyframes marquee {
    from {
      transform: translateY(0);
    }
    to {
      transform: translateY(-50%);
    }
  }

  &:hover .marquee__inner {
    animation-play-state: paused;
  }

  @media (prefers-reduced-motion: reduce) {
    .marquee__inner {
      animation: none;
    }
  }
`;

export default ScrollingIcons;
