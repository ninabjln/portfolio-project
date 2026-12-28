"use client";
import Image from "next/image";
import React from "react";
import styled from "styled-components";

const ArtProjectsCard = () => {
  return (
    <StyledWrapper>
      <label className="folder">
        <input
          type="checkbox"
          className="folder-toggle"
          aria-label="Open folder"
        />

        <div className="folder-stage">
          <div className="folder-back" />

          <div className="cards">
            <div className="card card-1">
              <Image
                src="/charecters/neso.webp"
                alt="neso"
                className="card-image"
                width={164}
                height={214}
              />
            </div>

            <div className="card card-2">
              <Image
                src="/charecters/redrawing-girl-with-purl-earings.webp"
                alt="Art project 2"
                className="card-image"
                width={164}
                height={214}
              />
            </div>

            <div className="card card-3">
              <Image
                src="/charecters/neso.webp"
                alt="Art project 3"
                className="card-image"
                width={164}
                height={214}
              />
            </div>
          </div>

          <div className="flap">
            <div className="flap-blur" />

            <svg
              width={321}
              height={241}
              viewBox="0 0 321 241"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g filter="url(#filter0_i_flap)">
                <path
                  d="M0 25C0 11.1929 11.1929 0 25 0H136.084C143.044 0 149.689 2.90139 154.42 8.00608L178.08 33.5343C182.811 38.639 189.456 41.5404 196.416 41.5404H296C309.807 41.5404 321 52.7333 321 66.5404V216C321 229.807 309.807 241 296 241H25C11.1929 241 0 229.807 0 216V25Z"
                  fill="var(--flap-fill)"
                  fillOpacity="var(--flap-fill-opacity)"
                />

                <path
                  d="M25 0.5H136.084C142.905 0.5 149.417 3.3431 154.054 8.3457L177.713 33.874C182.539 39.0808 189.317 42.04 196.416 42.04H296C309.531 42.04 320.5 53.0092 320.5 66.54V216C320.5 229.531 309.531 240.5 296 240.5H25C11.469 240.5 0.5 229.531 0.5 216V25C0.5 11.469 11.469 0.5 25 0.5Z"
                  stroke="var(--flap-stroke)"
                />
              </g>

              <defs>
                <filter
                  id="filter0_i_flap"
                  x="-25.4"
                  y="-25.4"
                  width="371.8"
                  height="291.8"
                  filterUnits="userSpaceOnUse"
                  colorInterpolationFilters="sRGB"
                >
                  <feFlood floodOpacity={0} result="BackgroundImageFix" />

                  <feBlend
                    mode="normal"
                    in="SourceGraphic"
                    in2="BackgroundImageFix"
                    result="shape"
                  />

                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />

                  <feOffset />

                  <feGaussianBlur stdDeviation="2.65" />

                  <feComposite
                    in2="hardAlpha"
                    operator="arithmetic"
                    k2={-1}
                    k3={1}
                  />

                  <feColorMatrix
                    type="matrix"
                    values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.37 0"
                  />

                  <feBlend
                    mode="normal"
                    in2="shape"
                    result="effect1_innerShadow_flap"
                  />
                </filter>
              </defs>
            </svg>
          </div>
        </div>
      </label>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  zoom: 0.8;
  & {
    /* Folder colors */
    --back-fill: #f5efc6;
    --back-inset-shadow: inset 0 0 6px 2px rgba(255, 255, 255, 0.37);

    --flap-fill: #4a2e27;
    --flap-fill-opacity: 0.55;
    --flap-stroke: #979797;

    /* Paper colors */
    --card-fill: #f1f1f1;
    --card-stroke: #e0e0e0;

    /* Folder dimensions */
    --base-w: 321px;
    --base-h: 270px;

    /* Paper dimensions */
    --card-w: 164px;
    --card-h: 214px;

    /* Image dimensions */
    --image-height: 100px;

    /* Folder blur */
    --folder-blur: 2px;
  }

  .folder {
    position: relative;
    width: var(--base-w);
    height: var(--base-h);
    display: block;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    user-select: none;
  }

  .folder-toggle {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;
  }

  .folder-stage {
    position: absolute;
    inset: 0;
    perspective: 800px;
  }

  .folder-back {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: var(--base-w);
    height: var(--base-h);
    border-radius: 25px;
    background-color: var(--back-fill);
    box-shadow: var(--back-inset-shadow);
  }

  /* Papers */

  .cards {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 0;
    height: 0;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .card {
    position: absolute;
    top: 50%;
    left: 50%;

    width: var(--card-w);
    height: var(--card-h);

    background: transparent;
    border: none;
    border-radius: 20px;

    box-sizing: border-box;
    padding: 0;
    overflow: hidden;

    transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.15);
  }

  /* Images inside the papers */

  .card-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
    border-radius: inherit;
  }

  /* Default paper positions */

  .card-1 {
    transform: translate(-50%, -50%) translate(40px, -10px) rotate(10deg);
  }

  .card-2 {
    transform: translate(-50%, -50%) translate(3px, -20px) rotate(2deg);
    transition-delay: 0.02s;
  }

  .card-3 {
    transform: translate(-50%, -50%) translate(-40px, -22px) rotate(-5deg);
  }

  /* Hover animation */

  .folder:hover .card-1 {
    transform: translate(-50%, -50%) translate(40px, -30px) rotate(14deg);
    transition-delay: 0.12s;
  }

  .folder:hover .card-2 {
    transform: translate(-50%, -50%) translate(3px, -35px) rotate(-1deg);
    transition-delay: 0.06s;
  }

  .folder:hover .card-3 {
    transform: translate(-50%, -50%) translate(-40px, -44px) rotate(-9deg);
    transition-delay: 0s;
  }

  /* Open folder animation */

 .folder-toggle:checked ~ .folder-stage .card-1 {
  transform: translate(-50%, -50%) translate(40px, -30px) rotate(14deg);
  transition-delay: 0.12s;
}

.folder-toggle:checked ~ .folder-stage .card-2 {
  transform: translate(-50%, -50%) translate(3px, -35px) rotate(-1deg);
  transition-delay: 0.06s;
}

.folder-toggle:checked ~ .folder-stage .card-3 {
  transform: translate(-50%, -50%) translate(-40px, -44px) rotate(-9deg);
  transition-delay: 0s;
}

  /* Front folder flap */

  .flap {
    position: absolute;
    top: 50%;
    left: 50%;
    margin-top: 16px;

    width: 321px;
    height: 241px;

    transform: translate(-50%, -50%) rotateX(-15deg);
    transform-origin: bottom center;
    transform-style: preserve-3d;

    transition: transform 0.45s cubic-bezier(0.2, 0.9, 0.3, 1.1);
  }

  .folder:hover .flap {
    transform: translate(-50%, -50%) rotateX(-45deg);
  }

  .folder-toggle:checked ~ .folder-stage .flap {
  transform: translate(-50%, -50%) rotateX(-45deg);
}
  /* Reduced glass blur */

  .flap-blur {
    position: absolute;
    inset: 0;

    backdrop-filter: blur(var(--folder-blur));
    -webkit-backdrop-filter: blur(var(--folder-blur));

    clip-path: path(
      "M0 25C0 11.1929 11.1929 0 25 0H136.084C143.044 0 149.689 2.90139 154.42 8.00608L178.08 33.5343C182.811 38.639 189.456 41.5404 196.416 41.5404H296C309.807 41.5404 321 52.7333 321 66.5404V216C321 229.807 309.807 241 296 241H25C11.1929 241 0 229.807 0 216V25Z"
    );

    -webkit-clip-path: path(
      "M0 25C0 11.1929 11.1929 0 25 0H136.084C143.044 0 149.689 2.90139 154.42 8.00608L178.08 33.5343C182.811 38.639 189.456 41.5404 196.416 41.5404H296C309.807 41.5404 321 52.7333 321 66.5404V216C321 229.807 309.807 241 296 241H25C11.1929 241 0 229.807 0 216V25Z"
    );

    transform: translateZ(0);
    backface-visibility: hidden;
    -webkit-backface-visibility: hidden;
  }

  .flap svg {
    position: absolute;
    inset: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    .card,
    .flap {
      transition: none;
    }
  }
`;

export default ArtProjectsCard;
