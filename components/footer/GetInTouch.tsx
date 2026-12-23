// import React from 'react';
// import styled from 'styled-components';

// const GetInTouch = () => {
//   return (
//     <StyledWrapper>
//       <div className="animation">
//         <h1 className='font-roboto-slab text-primary text-[18px] lg:text-2xl font-semibold'>Get In Touch? --&#62; </h1>
//       </div>
//     </StyledWrapper>
//   );
// }

// const StyledWrapper = styled.div`
//   @keyframes typing {
//     from {
//       width: 0;
//     }
//   }

//   @keyframes blink-caret {
//     50% {
//       border-color: transparent;
//     }
//   }
//   /* When you change the amount of characters in the h1, you have to change
//   the with: 14ch and  steps(14, end), if there is 14 characters, put 14,
//   if there is 20 put 20 */
//   .animation {
//     font: semibold 200% Consolas, Montserrat, monospace;
//     border-right: .1em solid black;
//     width:ch;
//     margin: 2em 2em;
//     white-space: nowrap;
//     overflow: hidden;
//     -webkit-animation: typing 5s steps(13, end),
//   	           blink-caret .5s step-end infinite alternate;
//   }`;

// export default GetInTouch;

"use client";

import React, { useEffect, useRef, useState } from "react";
import styled from "styled-components";

const GetInTouch = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.2,
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <StyledWrapper ref={ref}>
      <div className={`animation ${isVisible ? "start" : ""}`}>
        <h1 className="font-roboto-slab text-primary text-[20px] lg:text-2xl font-semibold">
          Get In Touch? --&gt;
        </h1>
      </div>
    </StyledWrapper>
  );
};

const StyledWrapper = styled.div`
  @keyframes typing {
    from {
      clip-path: inset(0 100% 0 0);
    }
    to {
      clip-path: inset(0 0 0 0);
    }
  }

  @keyframes blink-caret {
    50% {
      border-color: transparent;
    }
  }

  .animation {
    display: inline-block;
    width: fit-content;
    margin: 2em;
    white-space: nowrap;
    clip-path: inset(0 100% 0 0);
  }

  .animation.start {
    border-right: 2px solid currentColor;

    animation:
      typing 2s steps(18, end) forwards,
      blink-caret 0.6s step-end infinite;
  }

  @media (max-width: 768px) {
    .animation {
      margin: 1em;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .animation,
    .animation.start {
      animation: none;
      clip-path: none;
      border-right: none;
    }
  }
`;

export default GetInTouch;