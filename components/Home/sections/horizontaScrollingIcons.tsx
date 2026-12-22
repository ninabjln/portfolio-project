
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

const HorizontalScrollingIcons: React.FC = () => {
  return (
    <StyledWrapper>
      <div className="marquee">
        <div className="marquee__inner">
          {[0, 1].map((group) => (
            <div
              className="marquee__group"
              key={group}
              aria-hidden={group === 1}
            >
              {technologies.map(({ name, icon: Icon }) => (
                <span className="technology" key={name}>
                  <Icon className="icon" />
                  {name}
                </span>
              ))}
            </div>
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
    overflow: hidden;

    mask-image: linear-gradient(
      to right,
      transparent,
      black 5%,
      black 95%,
      transparent
    );
  }

  .marquee__inner {
    display: flex;
    width: max-content;
    animation: marquee 35s linear infinite;
  }

  .marquee__group {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .technology {
    display: flex;
    align-items: center;
    gap: 8px;
    white-space: nowrap;
    padding: 10px 16px;
    color: #252525;
    font-size: 1rem;
  }

  .icon {
    font-size: 1.3rem;
    flex-shrink: 0;
  }

  @keyframes marquee {
    from {
      transform: translateX(0);
    }

    to {
      transform: translateX(-50%);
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

export default HorizontalScrollingIcons;
