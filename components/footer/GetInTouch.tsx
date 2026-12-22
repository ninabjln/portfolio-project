import React from 'react';
import styled from 'styled-components';

const GetInTouch = () => {
  return (
    <StyledWrapper>
      <div className="animation">
        <h1 className='font-roboto-slab text-primary sm:text-[22px] text-2xl font-semibold'>Get In Touch? --&#62; </h1>
      </div>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  @keyframes typing {
    from {
      width: 0;
    }
  }

  @keyframes blink-caret {
    50% {
      border-color: transparent;
    }
  }
  /* When you change the amount of characters in the h1, you have to change 
  the with: 14ch and  steps(14, end), if there is 14 characters, put 14, 
  if there is 20 put 20 */
  .animation {
    font: semibold 200% Consolas, Montserrat, monospace;
    border-right: .1em solid black;
    width:ch;
    margin: 2em 2em;
    white-space: nowrap;
    overflow: hidden;
    -webkit-animation: typing 5s steps(13, end),
  	           blink-caret .5s step-end infinite alternate;
  }`;

export default GetInTouch;
