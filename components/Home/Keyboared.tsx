"use client";
import { useMedia } from "react-use";
import styled from "styled-components";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

type KeyboardKeyProps = {
  children: ReactNode;
  color?: string;
  textColor?: string;
  fontSize?: number;
  onClick?: () => void;
};

const Button = styled.div<{
  $color: string;
  $textColor: string;
  $fontSize: number;
}>`
  position: relative;
  isolation: isolate;
  display: inline-flex;
  align-items: center;
  justify-content: center;

  box-sizing: border-box;
  width: fit-content;
  min-width: 40px;
  height: 80px;
  padding: 0 12px;
  margin: 8px;

  border: none;
  border-radius: 10px;
  cursor: pointer;
  user-select: none;

  color: ${({ $textColor }) => $textColor};
  font-family: "Roboto Slab", serif;
  font-size: ${({ $fontSize }) => $fontSize}px;
  font-weight: bold;
  white-space: nowrap;

  box-shadow:
    inset 0 0 0 0 #44413c,
    0 0 0 3px #44413c,
    10px 10px 6px 0 rgba(80, 77, 71, 0.7);

  transition: box-shadow 0.1s ease;

  &::before {
    content: "";
    position: absolute;
    z-index: -1;
    left: 10px;
    right: 10px;
    top: 12px;
    bottom: 12px;

    border-radius: 7px;

    background: linear-gradient(
      0deg,
      color-mix(in srgb, ${({ $color }) => $color}, black 20%),
      ${({ $color }) => $color}
    );

    box-shadow:
      0 -1px 0 #ffffff80,
      0 2px 0 #00000030;

    transition: background 0.1s ease;
  }

  &::after {
    content: "";
    position: absolute;
    z-index: -2;
    inset: 0;

    border-top: 40px solid
      color-mix(in srgb, ${({ $color }) => $color}, white 18%);
    border-bottom: 40px solid
      color-mix(in srgb, ${({ $color }) => $color}, black 25%);
    border-left: 40px solid ${({ $color }) => $color};
    border-right: 40px solid ${({ $color }) => $color};

    border-radius: 10px;
    filter: blur(1px);
  }

  &:active {
    box-shadow:
      inset 0 0 6px #44413c,
      0 0 0 1.5px #44413c,
      6px 6px 12px rgba(80, 77, 71, 0.6);
  }

  &:active::before {
    background: linear-gradient(
      0deg,
      color-mix(in srgb, ${({ $color }) => $color}, black 18%),
      color-mix(in srgb, ${({ $color }) => $color}, white 8%)
    );
  }
`;

function Keyboard({
  children,
  color = "#c4bfb4",
  textColor = "#968f84",
  fontSize = 20,
  onClick,
}: KeyboardKeyProps) {
  return (
    <Button
      $color={color}
      $textColor={textColor}
      $fontSize={fontSize}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onClick?.();
        }
      }}
    >
      {children}
    </Button>
  );
}

export const KeyboardKeys = () => {
  const router = useRouter();
  const isMobile = useMedia("(max-width: 1024px)", false);

  return isMobile ? (
    <div className="flex  flex-col justify-center items-start m-4">
      <div className="flex flex-row  ">
        <Keyboard
          color="#7d7d7d"
          textColor="#cfcfcf"
          fontSize={16}
          onClick={() => router.push("./projects/reactjs")}
        >
          React.js
        </Keyboard>
        <Keyboard
          color="#4a2e27"
          textColor="#cfcfcf"
          fontSize={16}
          onClick={() => router.push("./projects/javascript")}
        >
          JavaScript
        </Keyboard>
        <Keyboard
          color="#231815"
          textColor="#cfcfcf"
          fontSize={16}
          onClick={() => router.push("./projects/html-css")}
        >
          html / css
        </Keyboard>
      </div>
      <div className="flex ml-20">
        <Keyboard
          color="#4d0e12"
          textColor="#cfcfcf"
          fontSize={16}
          onClick={() => router.push("./projects/nextjs")}
        >
          Next.js
        </Keyboard>
      </div>
    </div>
  ) : (
    <div className="flex items-start flex-col justify-center  m-4">
      <div>
        <Keyboard
          color="#7d7d7d"
          textColor="#cfcfcf"
          fontSize={20}
          onClick={() => router.push("./projects/reactjs")}
        >
          React.js
        </Keyboard>
        <Keyboard
          color="#4a2e27"
          textColor="#cfcfcf"
          fontSize={20}
          onClick={() => router.push("./projects/javascript")}
        >
          JavaScript
        </Keyboard>
        <Keyboard
          color="#231814"
          textColor="#cfcfcf"
          fontSize={20}
          onClick={() => router.push("./projects/html-css")}
        >
          html / css
        </Keyboard>
      </div>
      <div className="flex ml-30">
        <Keyboard
          color="#4d0e12"
          textColor="#cfcfcf"
          fontSize={20}
          onClick={() => router.push("./projects/nextjs")}
        >
          Next.js
        </Keyboard>
      </div>
    </div>
  );
};
export default KeyboardKeys;
