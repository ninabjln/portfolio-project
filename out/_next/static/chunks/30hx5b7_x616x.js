(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,98446,a=>{var b=a.i(43476),c=a.i(46085),d=a.i(97053),e=a.i(18566);let f=d.f.div.withConfig({displayName:"Keyboared__Button",componentId:"sc-1df7c80a-0"})`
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

  color: ${({$textColor:a})=>a};
  font-family: "Roboto Slab", serif;
  font-size: ${({$fontSize:a})=>a}px;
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
      color-mix(in srgb, ${({$color:a})=>a}, black 20%),
      ${({$color:a})=>a}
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
      color-mix(in srgb, ${({$color:a})=>a}, white 18%);
    border-bottom: 40px solid
      color-mix(in srgb, ${({$color:a})=>a}, black 25%);
    border-left: 40px solid ${({$color:a})=>a};
    border-right: 40px solid ${({$color:a})=>a};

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
      color-mix(in srgb, ${({$color:a})=>a}, black 18%),
      color-mix(in srgb, ${({$color:a})=>a}, white 8%)
    );
  }
`;function g({children:a,color:c="#c4bfb4",textColor:d="#968f84",fontSize:e=20,onClick:h}){return(0,b.jsx)(f,{$color:c,$textColor:d,$fontSize:e,onClick:h,role:"button",tabIndex:0,onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),h?.())},children:a})}a.s(["default",0,()=>{let a=(0,e.useRouter)();return(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"flex  flex-col justify-center items-start m-4",children:[(0,b.jsxs)("div",{className:"flex flex-row  ",children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231815",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-20",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]}):(0,b.jsxs)("div",{className:"flex items-start flex-col justify-center  m-4",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231814",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-30",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]})}])},25408,a=>{var b=a.i(43476),c=a.i(40141);function d(a){return(0,c.f)({tag:"svg",attr:{viewBox:"0 0 448 512"},child:[{tag:"path",attr:{d:"M446.7 98.6l-67.6 318.8c-5.1 22.5-18.4 28.1-37.3 17.5l-103-75.9-49.7 47.8c-5.5 5.5-10.1 10.1-20.7 10.1l7.4-104.9 190.9-172.5c8.3-7.4-1.8-11.5-12.9-4.1L117.8 284 16.2 252.2c-22.1-6.9-22.5-22.1 4.6-32.7L418.2 66.4c18.4-6.9 34.5 4.1 28.5 32.2z"},child:[]}]})(a)}function e(a){return(0,c.f)({tag:"svg",attr:{viewBox:"0 0 496 512"},child:[{tag:"path",attr:{d:"M165.9 397.4c0 2-2.3 3.6-5.2 3.6-3.3.3-5.6-1.3-5.6-3.6 0-2 2.3-3.6 5.2-3.6 3-.3 5.6 1.3 5.6 3.6zm-31.1-4.5c-.7 2 1.3 4.3 4.3 4.9 2.6 1 5.6 0 6.2-2s-1.3-4.3-4.3-5.2c-2.6-.7-5.5.3-6.2 2.3zm44.2-1.7c-2.9.7-4.9 2.6-4.6 4.9.3 2 2.9 3.3 5.9 2.6 2.9-.7 4.9-2.6 4.6-4.6-.3-1.9-3-3.2-5.9-2.9zM244.8 8C106.1 8 0 113.3 0 252c0 110.9 69.8 205.8 169.5 239.2 12.8 2.3 17.3-5.6 17.3-12.1 0-6.2-.3-40.4-.3-61.4 0 0-70 15-84.7-29.8 0 0-11.4-29.1-27.8-36.6 0 0-22.9-15.7 1.6-15.4 0 0 24.9 2 38.6 25.8 21.9 38.6 58.6 27.5 72.9 20.9 2.3-16 8.8-27.1 16-33.7-55.9-6.2-112.3-14.3-112.3-110.5 0-27.5 7.6-41.3 23.6-58.9-2.6-6.5-11.1-33.3 2.6-67.9 20.9-6.5 69 27 69 27 20-5.6 41.5-8.5 62.8-8.5s42.8 2.9 62.8 8.5c0 0 48.1-33.6 69-27 13.7 34.7 5.2 61.4 2.6 67.9 16 17.7 25.8 31.5 25.8 58.9 0 96.5-58.9 104.2-114.8 110.5 9.2 7.9 17 22.9 17 46.4 0 33.7-.3 75.4-.3 83.6 0 6.5 4.6 14.4 17.3 12.1C428.2 457.8 496 362.9 496 252 496 113.3 383.5 8 244.8 8zM97.2 352.9c-1.3 1-1 3.3.7 5.2 1.6 1.6 3.9 2.3 5.2 1 1.3-1 1-3.3-.7-5.2-1.6-1.6-3.9-2.3-5.2-1zm-10.8-8.1c-.7 1.3.3 2.9 2.3 3.9 1.6 1 3.6.7 4.3-.7.7-1.3-.3-2.9-2.3-3.9-2-.6-3.6-.3-4.3.7zm32.4 35.6c-1.6 1.3-1 4.3 1.3 6.2 2.3 2.3 5.2 2.6 6.5 1 1.3-1.3.7-4.3-1.3-6.2-2.2-2.3-5.2-2.6-6.5-1zm-11.4-14.7c-1.6 1-1.6 3.6 0 5.9 1.6 2.3 4.3 3.3 5.6 2.3 1.6-1.3 1.6-3.9 0-6.2-1.4-2.3-4-3.3-5.6-2z"},child:[]}]})(a)}function f(a){return(0,c.f)({tag:"svg",attr:{viewBox:"0 0 512 512"},child:[{tag:"path",attr:{d:"M256 8C118.941 8 8 118.919 8 256c0 137.059 110.919 248 248 248 48.154 0 95.342-14.14 135.408-40.223 12.005-7.815 14.625-24.288 5.552-35.372l-10.177-12.433c-7.671-9.371-21.179-11.667-31.373-5.129C325.92 429.757 291.314 440 256 440c-101.458 0-184-82.542-184-184S154.542 72 256 72c100.139 0 184 57.619 184 160 0 38.786-21.093 79.742-58.17 83.693-17.349-.454-16.91-12.857-13.476-30.024l23.433-121.11C394.653 149.75 383.308 136 368.225 136h-44.981a13.518 13.518 0 0 0-13.432 11.993l-.01.092c-14.697-17.901-40.448-21.775-59.971-21.775-74.58 0-137.831 62.234-137.831 151.46 0 65.303 36.785 105.87 96 105.87 26.984 0 57.369-15.637 74.991-38.333 9.522 34.104 40.613 34.103 70.71 34.103C462.609 379.41 504 307.798 504 232 504 95.653 394.023 8 256 8zm-21.68 304.43c-22.249 0-36.07-15.623-36.07-40.771 0-44.993 30.779-72.729 58.63-72.729 22.292 0 35.601 15.241 35.601 40.77 0 45.061-33.875 72.73-58.161 72.73z"},child:[]}]})(a)}var g=a.i(97053);let h=({icon:a,iconColor:c="#ffffff",backgroundColor:d="#24292e",size:e=45,iconSize:f=24,onClick:g,ariaLabel:h="Button"})=>(0,b.jsx)(i,{$backgroundColor:d,$iconColor:c,$size:e,$iconSize:f,children:(0,b.jsxs)("button",{className:"Btn",onClick:g,"aria-label":h,children:[(0,b.jsx)("span",{className:"svgContainer",children:a}),(0,b.jsx)("span",{className:"BG"})]})}),i=g.f.div.withConfig({displayName:"SocialButtons__StyledWrapper",componentId:"sc-9a403d15-0"})`
  .Btn {
    width: ${({$size:a})=>a}px;
    height: ${({$size:a})=>a}px;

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

    color: ${({$iconColor:a})=>a};

    backdrop-filter: blur(2px);
    letter-spacing: 0.8px;
    border-radius: 10px;
    transition: all 0.3s;

    border: 1px solid rgba(156, 156, 156, 0.7);

    & > svg {
      width: ${({$iconSize:a})=>a}px;
      height: ${({$iconSize:a})=>a}px;
    }
  }

  .BG {
    position: absolute;
    content: "";
    width: 100%;
    height: 100%;

    background: ${({$backgroundColor:a})=>a};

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
`;a.s(["SocialButtons",0,function(){return(0,b.jsxs)("div",{className:"flex gap-6",children:[(0,b.jsx)(h,{icon:(0,b.jsx)(f,{}),iconColor:"#f5efc6",backgroundColor:"#4d0e12",size:45,iconSize:24,onClick:()=>window.location.href="mailto:ninabjln@gmail.com"}),(0,b.jsx)(h,{icon:(0,b.jsx)(e,{}),iconColor:"#f5efc6",backgroundColor:"#252525",size:45,iconSize:24,onClick:()=>window.open("https://github.com/ninabjln","_blank")}),(0,b.jsx)(h,{icon:(0,b.jsx)(d,{}),iconColor:"#f5efc6",backgroundColor:"#24A1DE",size:45,iconSize:24,onClick:()=>window.open("https://t.me/NinaBjln","_blank")})]})}],25408)},10142,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 ",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]  pr-10",children:"01"}),(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]",children:"whoAmI?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-background font-montserrat mb-6",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 ",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[16px]  pr-10",children:"01"}),(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[16px]",children:"whoAmI?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-14 items-start pl-20 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-background font-montserrat mb-10",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])},47330,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-background font-montserrat mb-6",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-124 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-col p-14 items-start pl-60 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-background font-montserrat mb-10",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])},93041,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-secondary font-montserrat mb-6",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-primary text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-62 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-14 items-start pl-40 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-secondary font-montserrat mb-10",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-primary text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])}]);})()