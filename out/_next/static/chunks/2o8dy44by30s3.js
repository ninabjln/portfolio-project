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
`;function g({children:a,color:c="#c4bfb4",textColor:d="#968f84",fontSize:e=20,onClick:h}){return(0,b.jsx)(f,{$color:c,$textColor:d,$fontSize:e,onClick:h,role:"button",tabIndex:0,onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),h?.())},children:a})}a.s(["default",0,()=>{let a=(0,e.useRouter)();return(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"flex  flex-col justify-center items-start m-4",children:[(0,b.jsxs)("div",{className:"flex flex-row  ",children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231815",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-20",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]}):(0,b.jsxs)("div",{className:"flex items-start flex-col justify-center  m-4",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231814",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-30",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]})}])},10142,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 ",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]  pr-10",children:"01"}),(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]",children:"whoAmI?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-background font-montserrat mb-6",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 ",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[16px]  pr-10",children:"01"}),(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[16px]",children:"whoAmI?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-14 items-start pl-20 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-background font-montserrat mb-10",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])},47330,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-background font-montserrat mb-6",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-124 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-col p-14 items-start pl-60 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-background font-montserrat mb-10",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])},93041,a=>{var b=a.i(43476),c=a.i(46085);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-secondary font-montserrat mb-6",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-primary text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-62 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]",children:"whatIDo?"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-14 items-start pl-40 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-secondary font-montserrat mb-10",children:"( What I do )"}),(0,b.jsxs)("p",{className:"text-primary text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I build websites where design meets functionality. With a background in graphic design, I work with frontend technologies and WordPress to bring ideas to life on the web.",(0,b.jsx)("br",{}),"I'm drawn to interactive experiences, subtle animations, and motion that makes digital interfaces feel more alive.",(0,b.jsx)("br",{}),"I love exploring the space between design and development, turning visual ideas into engaging experiences that are not only functional but also enjoyable to explore.",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]})]})])}]);})()