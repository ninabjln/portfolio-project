"use client";
import { FaAt, FaGithub, FaTelegramPlane } from "react-icons/fa";
import type { ReactNode } from "react";
import styled from "styled-components";

type ButtonProps = {
  icon: ReactNode;
  iconColor?: string;
  backgroundColor?: string;
  size?: number;
  iconSize?: number;
  onClick?: () => void;
  ariaLabel?: string;
};

const Button = ({
  icon,
  iconColor = "#ffffff",
  backgroundColor = "#24292e",
  size = 45,
  iconSize = 24,
  onClick,
  ariaLabel = "Button",
}: ButtonProps) => {
  return (
    <StyledWrapper
      $backgroundColor={backgroundColor}
      $iconColor={iconColor}
      $size={size}
      $iconSize={iconSize}
    >
      <button className="Btn" onClick={onClick} aria-label={ariaLabel}>
        <span className="svgContainer">{icon}</span>
        <span className="BG" />
      </button>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div<{
  $backgroundColor: string;
  $iconColor: string;
  $size: number;
  $iconSize: number;
}>`
  .Btn {
    width: ${({ $size }) => $size}px;
    height: ${({ $size }) => $size}px;

    display: flex;
    align-items: center;
    justify-content: center;

    border: none;
    background-color: transparent;
    position: relative;
    border-radius: 7px;
    cursor: pointer;
    transition: all 0.3s;
  }

  .svgContainer {
    width: 100%;
    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    color: ${({ $iconColor }) => $iconColor};

    backdrop-filter: blur(2px);
    letter-spacing: 0.8px;
    border-radius: 10px;
    transition: all 0.3s;

    border: 1px solid rgba(156, 156, 156, 0.7);

    & > svg {
      width: ${({ $iconSize }) => $iconSize}px;
      height: ${({ $iconSize }) => $iconSize}px;
    }
  }

  .BG {
    position: absolute;
    content: "";
    width: 100%;
    height: 100%;

    background: ${({ $backgroundColor }) => $backgroundColor};

    z-index: -1;
    border-radius: 9px;
    pointer-events: none;
    transition: all 0.3s;
  }

  .Btn:hover .BG {
    transform: rotate(35deg);
    transform-origin: bottom;
  }

  .Btn:hover .svgContainer {
    background-color: rgba(156, 156, 156, 0.466);
  }
`;

export function SocialButtons() {
  return (
    <div className="flex gap-6">
      <Button
        icon={<FaAt />}
        iconColor="#f5efc6"
        backgroundColor="#4d0e12"
        size={40}
        iconSize={22}
        onClick={() => window.location.href = "mailto:ninabjln@gmail.com"}
      />

      <Button
        icon={<FaGithub />}
        iconColor="#f5efc6"
        backgroundColor="#252525"
        size={40}
        iconSize={22}
        onClick={() => window.open("https://github.com/ninabjln", "_blank")}
      />

      <Button
        icon={<FaTelegramPlane />}
        iconColor="#f5efc6"
        backgroundColor="#24A1DE"
        size={40}
        iconSize={22}
        onClick={() => window.open("https://t.me/NinaBjln", "_blank")}
      />
    </div>
  );
}