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
`;function g({children:a,color:c="#c4bfb4",textColor:d="#968f84",fontSize:e=20,onClick:h}){return(0,b.jsx)(f,{$color:c,$textColor:d,$fontSize:e,onClick:h,role:"button",tabIndex:0,onKeyDown:a=>{("Enter"===a.key||" "===a.key)&&(a.preventDefault(),h?.())},children:a})}a.s(["default",0,()=>{let a=(0,e.useRouter)();return(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"flex  flex-col justify-center items-start m-4",children:[(0,b.jsxs)("div",{className:"flex flex-row  ",children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231815",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-20",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:16,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]}):(0,b.jsxs)("div",{className:"flex items-start flex-col justify-center  m-4",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)(g,{color:"#7d7d7d",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/reactjs"),children:"React.js"}),(0,b.jsx)(g,{color:"#4a2e27",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/javascript"),children:"JavaScript"}),(0,b.jsx)(g,{color:"#231814",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/html-css"),children:"html / css"})]}),(0,b.jsx)("div",{className:"flex ml-30",children:(0,b.jsx)(g,{color:"#4d0e12",textColor:"#cfcfcf",fontSize:20,onClick:()=>a.push("./projects/nextjs"),children:"Next.js"})})]})}])},62632,a=>{var b=a.i(43476),c=a.i(46085),d=a.i(25164);a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]  pr-3",children:"01"}),(0,b.jsx)("p",{className:"text-background font-roboto-slab text-[14px]",children:"AboutMe"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col md:flex-row min-h-150 md:min-h-126 w-full min-w-0",children:[(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-6 md:p-8 lg:p-12 flex-1 min-w-0",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-light font-montserrat mb-6",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light sw-full max-w-full min-w-0 wrap-break-word",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-lg",children:" }"})]})]}),(0,b.jsx)("div",{className:"mt-4 mb-30 mx-6 md:my-12",children:(0,b.jsx)(d.default,{src:"/me-profile/me-ochor-bg.webp",alt:"profile",width:300,height:300})})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4d0e12] flex border-2 border-[#4d0e12] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]  pr-10",children:"01"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]",children:"AboutMe"})]})}),(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-row p-14 items-start  min-h-[450]",children:[(0,b.jsxs)("div",{className:"bg-[#4d0e12] flex flex-col p-14 items-start pl-2 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-light font-montserrat mb-10",children:"( About Me )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"Hi, I'm Nina, a frontend developer with a background in graphic design.",(0,b.jsx)("br",{}),"I enjoy bringing ideas to life through code, creating interactive web experiences, and exploring the balance between visual design and functionality. ",(0,b.jsx)("br",{}),"My design background has shaped the way I approach development, paying attention not only to how things work, but also to how they look and feel. ",(0,b.jsx)("br",{}),"I'm always curious to learn, experiment with new ideas, and find creative ways to make the web a more engaging place."," ",(0,b.jsx)("span",{className:"text-xl",children:" }"})]})]}),(0,b.jsx)("div",{children:(0,b.jsx)(d.default,{className:"pt-14",src:"/me-profile/me-ochor-bg.webp",alt:"profile",width:300,height:300})})]})]})])},43251,a=>{var b=a.i(43476),c=a.i(46085),d=a.i(97053),e=a.i(40141);function f(a){return(0,e.f)({tag:"svg",attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zm-1.139 7.488q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518M7 7.596v1.113h1.3V14.5h1.221V8.709h1.289V7.596z"},child:[]}]})(a)}function g(a){return(0,e.f)({tag:"svg",attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M14 0a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2zM9.053 7.596v3.127l-.007 1.752q0 .498-.186.752t-.556.263q-.342 0-.528-.234-.185-.234-.185-.684v-.175H6.37v.185q0 .665.253 1.113.255.45.703.674.44.225 1.016.225.88 0 1.406-.498.527-.498.527-1.485l.007-1.752V7.596zm3.808-.108q-.585 0-1.006.244a1.67 1.67 0 0 0-.634.674 2.1 2.1 0 0 0-.225.996q0 .753.293 1.182.303.42.967.732l.469.215q.438.186.625.43.185.244.185.635 0 .478-.166.703-.156.224-.527.224-.361.001-.547-.244-.186-.243-.205-.752h-1.162q.02.996.498 1.524.479.527 1.386.527.909 0 1.417-.518.507-.517.507-1.484 0-.81-.332-1.289t-1.045-.79l-.449-.196q-.39-.166-.556-.381-.166-.214-.166-.576 0-.4.165-.596.177-.195.508-.195.361 0 .508.234.156.234.176.703h1.123q-.03-.976-.498-1.484-.47-.518-1.309-.518"},child:[]}]})(a)}function h(a){return(0,e.f)({tag:"svg",attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M14 4.5V11h-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zM1.356 15.29a1.2 1.2 0 0 1-.111-.449h.765a.58.58 0 0 0 .255.384q.105.073.249.114.143.041.319.041.246 0 .413-.07a.56.56 0 0 0 .255-.193.5.5 0 0 0 .085-.29.39.39 0 0 0-.153-.326q-.151-.12-.462-.193l-.619-.143a1.7 1.7 0 0 1-.539-.214 1 1 0 0 1-.351-.367 1.1 1.1 0 0 1-.123-.524q0-.366.19-.639.19-.272.528-.422.336-.15.776-.149.457 0 .78.152.324.153.5.41.18.255.2.566h-.75a.56.56 0 0 0-.12-.258.6.6 0 0 0-.247-.181.9.9 0 0 0-.369-.068q-.325 0-.513.152a.47.47 0 0 0-.184.384q0 .18.143.3a1 1 0 0 0 .405.175l.62.143q.326.075.566.211t.375.358.135.56q0 .37-.188.656a1.2 1.2 0 0 1-.539.439q-.351.158-.858.158-.381 0-.665-.09a1.4 1.4 0 0 1-.478-.252 1.1 1.1 0 0 1-.29-.375m4.274-2.23a1.7 1.7 0 0 0-.103.633v.495q0 .369.103.627a.83.83 0 0 0 .298.392.85.85 0 0 0 .478.132.9.9 0 0 0 .401-.088.7.7 0 0 0 .273-.249.8.8 0 0 0 .117-.363h.765v.076a1.27 1.27 0 0 1-.226.674 1.4 1.4 0 0 1-.55.454 1.8 1.8 0 0 1-.786.164q-.54 0-.914-.217a1.4 1.4 0 0 1-.571-.626q-.195-.408-.194-.976v-.498q0-.569.197-.979a1.44 1.44 0 0 1 .57-.633q.38-.222.912-.222.328 0 .607.097.28.093.489.272a1.32 1.32 0 0 1 .466.964v.073h-.765a.85.85 0 0 0-.12-.38.7.7 0 0 0-.273-.261.8.8 0 0 0-.398-.097.8.8 0 0 0-.475.138.87.87 0 0 0-.301.398m2.609 1.781a1.13 1.13 0 0 0 .401.823q.193.162.478.252.284.091.665.091.507 0 .858-.158.354-.158.54-.44a1.17 1.17 0 0 0 .187-.656q0-.336-.135-.56a1 1 0 0 0-.375-.357 2 2 0 0 0-.566-.21l-.62-.144a1 1 0 0 1-.405-.176.37.37 0 0 1-.143-.299q0-.234.184-.384.188-.152.513-.152.213 0 .369.068a.6.6 0 0 1 .246.181.56.56 0 0 1 .12.258h.75a1.1 1.1 0 0 0-.2-.566 1.2 1.2 0 0 0-.5-.41 1.8 1.8 0 0 0-.78-.152q-.438 0-.776.15-.336.149-.527.421-.19.273-.19.639 0 .302.123.524t.351.367q.228.143.54.213l.617.144q.311.073.463.193a.39.39 0 0 1 .153.326.5.5 0 0 1-.085.29.56.56 0 0 1-.255.193 1.1 1.1 0 0 1-.413.07q-.177 0-.32-.04a.8.8 0 0 1-.249-.115.58.58 0 0 1-.255-.384zm3.502.449a1.2 1.2 0 0 1-.11-.449h.764a.58.58 0 0 0 .255.384q.105.073.249.114.143.041.319.041.246 0 .413-.07a.56.56 0 0 0 .255-.193.5.5 0 0 0 .085-.29.39.39 0 0 0-.152-.326q-.153-.12-.463-.193l-.618-.143a1.7 1.7 0 0 1-.54-.214 1 1 0 0 1-.351-.367 1.1 1.1 0 0 1-.123-.524q0-.366.19-.639.19-.272.528-.422.336-.15.776-.149.458 0 .78.152.324.153.5.41.18.255.2.566h-.75a.56.56 0 0 0-.12-.258.6.6 0 0 0-.247-.181.9.9 0 0 0-.369-.068q-.325 0-.512.152a.47.47 0 0 0-.185.384q0 .18.143.3a1 1 0 0 0 .405.175l.62.143q.326.075.566.211t.375.358.135.56q0 .37-.187.656a1.2 1.2 0 0 1-.54.439q-.351.158-.858.158-.381 0-.665-.09a1.4 1.4 0 0 1-.478-.252 1.1 1.1 0 0 1-.29-.375"},child:[]}]})(a)}function i(a){return(0,e.f)({tag:"svg",attr:{fill:"currentColor",viewBox:"0 0 16 16"},child:[{tag:"path",attr:{fillRule:"evenodd",d:"M14 4.5V11h-1V4.5h-2A1.5 1.5 0 0 1 9.5 3V1H4a1 1 0 0 0-1 1v9H2V2a2 2 0 0 1 2-2h5.5zm-9.736 7.35v3.999h-.791v-1.714H1.79v1.714H1V11.85h.791v1.626h1.682V11.85h.79Zm2.251.662v3.337h-.794v-3.337H4.588v-.662h3.064v.662zm2.176 3.337v-2.66h.038l.952 2.159h.516l.946-2.16h.038v2.661h.715V11.85h-.8l-1.14 2.596H9.93L8.79 11.85h-.805v3.999zm4.71-.674h1.696v.674H12.61V11.85h.79v3.325Z"},child:[]}]})(a)}var j=a.i(11152);function k(a){return(0,e.f)({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"currentColor"},child:[{tag:"path",attr:{d:"M11.9996 4.85999C8.82628 4.85999 6.84294 6.44665 6.04961 9.61999C7.23961 8.03332 8.62794 7.43832 10.2146 7.83499C11.12 8.06109 11.7666 8.71757 12.4835 9.44545C13.6507 10.6295 15.0004 12 17.9496 12C21.1229 12 23.1063 10.4133 23.8996 7.23998C22.7096 8.82665 21.3213 9.42165 19.7346 9.02499C18.8292 8.79889 18.1827 8.1424 17.4657 7.41452C16.2995 6.23047 14.9498 4.85999 11.9996 4.85999ZM6.04961 12C2.87628 12 0.892943 13.5867 0.0996094 16.76C1.28961 15.1733 2.67794 14.5783 4.26461 14.975C5.17 15.2011 5.81657 15.8576 6.53354 16.5855C7.70073 17.7695 9.05039 19.14 11.9996 19.14C15.1729 19.14 17.1563 17.5533 17.9496 14.38C16.7596 15.9667 15.3713 16.5617 13.7846 16.165C12.8792 15.9389 12.2326 15.2824 11.5157 14.5545C10.3495 13.3705 8.99982 12 6.04961 12Z"},child:[]}]})(a)}function l(a){return(0,e.f)({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"currentColor"},child:[{tag:"path",attr:{d:"M12 22C6.47715 22 2 17.5228 2 12C2 6.47715 6.47715 2 12 2C17.5228 2 22 6.47715 22 12C22 17.5228 17.5228 22 12 22ZM15.9999 8H14.6499V12H15.9999V8ZM9.34609 9.70937L15.405 17.5379L16.4591 16.7293L9.68281 8H8V15.9969H9.34609V9.70937Z"},child:[]}]})(a)}function m(a){return(0,e.f)({tag:"svg",attr:{viewBox:"0 0 24 24",fill:"currentColor"},child:[{tag:"path",attr:{d:"M10.15 5.5498L8.43273 14.3844H10.4327L11.2914 9.96713H12.7914C13.3437 9.96713 13.7059 10.4066 13.6006 10.9488L12.9327 14.3844H14.9327L15.6006 10.9488C15.9167 9.32234 14.8298 8.00387 13.173 8.00387H11.673L12.15 5.5498H10.15ZM2.17285 8.00392H5.92285C7.71777 8.00392 8.89521 9.43226 8.55272 11.1942C8.21023 12.9562 6.47751 14.3845 4.68259 14.3845H2.93259L2.45557 16.8386H0.455566L2.17285 8.00392ZM3.31421 12.4212H5.06421C5.75456 12.4212 6.42099 11.8719 6.55272 11.1942C6.68444 10.5165 6.23159 9.96717 5.54123 9.96717H3.79123L3.31421 12.4212ZM17.1728 8.00392H20.9228C22.7178 8.00392 23.8952 9.43226 23.5527 11.1942C23.2102 12.9562 21.4775 14.3845 19.6826 14.3845H17.9326L17.4556 16.8386H15.4556L17.1728 8.00392ZM18.3142 12.4212H20.0642C20.7546 12.4212 21.421 11.8719 21.5527 11.1942C21.6844 10.5165 21.2316 9.96717 20.5412 9.96717H18.7912L18.3142 12.4212Z"},child:[]}]})(a)}function n(a){return(0,e.f)({tag:"svg",attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M22.219 11.784 11.784 22.219c-.407.407-.407 1.068 0 1.476.407.407 1.068.407 1.476 0L23.695 13.26c.407-.408.407-1.069 0-1.476-.408-.407-1.069-.407-1.476 0ZM20.132.305.305 20.132c-.407.407-.407 1.068 0 1.476.408.407 1.069.407 1.476 0L21.608 1.781c.407-.407.407-1.068 0-1.476-.408-.407-1.069-.407-1.476 0Z"},child:[]}]})(a)}function o(a){return(0,e.f)({tag:"svg",attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M24 0V24l-9.365-8.045V24H0V0ZM2.942 21.087h8.751V9.563l9.365 8.204V2.919L2.942 2.914Z"},child:[]}]})(a)}function p(a){return(0,e.f)({tag:"svg",attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M12.445.002a45.529 45.529 0 0 0-5.252 8.146 8.595 8.595 0 0 1-.555-.53 27.796 27.796 0 0 0-1.205-1.542 8.762 8.762 0 0 0-1.251 2.12 20.743 20.743 0 0 0-1.448 5.88 8.867 8.867 0 0 0 .338 3.468c1.312 3.48 3.794 5.593 7.445 6.337 3.055.438 5.755-.333 8.097-2.312 2.677-2.59 3.359-5.634 2.047-9.132a33.287 33.287 0 0 0-2.988-5.59A91.34 91.34 0 0 0 12.615.053a.216.216 0 0 0-.17-.051Zm-.336 3.906a50.93 50.93 0 0 1 4.794 6.552c.448.767.817 1.57 1.108 2.41.606 2.386-.044 4.354-1.951 5.904-1.845 1.298-3.87 1.683-6.072 1.156-2.376-.737-3.75-2.335-4.121-4.794a5.107 5.107 0 0 1 .242-2.266c.358-.908.79-1.774 1.3-2.601l1.446-2.121a397.33 397.33 0 0 0 3.254-4.24Z"},child:[]}]})(a)}function q(a){return(0,e.f)({tag:"svg",attr:{role:"img",viewBox:"0 0 24 24"},child:[{tag:"path",attr:{d:"M5.353 11.823a1.036 1.036 0 0 0-.395-1.422 1.063 1.063 0 0 0-1.437.399L.138 16.702a1.035 1.035 0 0 0 .395 1.422 1.063 1.063 0 0 0 1.437-.398l3.383-5.903Zm11.216 0a1.036 1.036 0 0 0-.394-1.422 1.064 1.064 0 0 0-1.438.399l-3.382 5.902a1.036 1.036 0 0 0 .394 1.422c.506.283 1.15.104 1.438-.398l3.382-5.903Zm7.293-4.525a1.036 1.036 0 0 0-.395-1.422 1.062 1.062 0 0 0-1.437.399l-3.383 5.902a1.036 1.036 0 0 0 .395 1.422 1.063 1.063 0 0 0 1.437-.399l3.383-5.902Zm-11.219 0a1.035 1.035 0 0 0-.394-1.422 1.064 1.064 0 0 0-1.438.398l-3.382 5.903a1.036 1.036 0 0 0 .394 1.422c.506.282 1.15.104 1.438-.399l3.382-5.902Z"},child:[]}]})(a)}let r=[{name:"JavaScript",icon:g},{name:"HTML5",icon:i},{name:"CSS3",icon:h},{name:"React.js",icon:j.K},{name:"Next.js",icon:l},{name:"TypeScript",icon:f},{name:"Tailwind CSS",icon:k},{name:"Shadcn UI",icon:n},{name:"Hono",icon:p},{name:"Drizzle",icon:q},{name:"Neon",icon:o},{name:"Node.js",icon:j.F},{name:"Python",icon:j.e},{name:"PHP",icon:m}],s=d.f.div.withConfig({displayName:"scrolingIcons__StyledWrapper",componentId:"sc-bf48b70d-0"})`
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
`,t=()=>(0,b.jsx)(s,{children:(0,b.jsx)("div",{className:"marquee",children:(0,b.jsxs)("div",{className:"marquee__inner",children:[r.map(({name:a,icon:c})=>(0,b.jsxs)("span",{className:"technology",children:[(0,b.jsx)(c,{className:"icon"}),a]},a)),r.map(({name:a,icon:c})=>(0,b.jsxs)("span",{className:"technology","aria-hidden":"true",children:[(0,b.jsx)(c,{className:"icon"}),a]},`duplicate-${a}`))]})})}),u=[{name:"JavaScript",icon:g},{name:"HTML5",icon:i},{name:"CSS3",icon:h},{name:"React.js",icon:j.K},{name:"Next.js",icon:l},{name:"TypeScript",icon:f},{name:"Tailwind CSS",icon:k},{name:"Shadcn UI",icon:n},{name:"Hono",icon:p},{name:"Drizzle",icon:q},{name:"Neon",icon:o},{name:"Node.js",icon:j.F},{name:"Python",icon:j.e},{name:"PHP",icon:m}],v=d.f.div.withConfig({displayName:"horizontaScrollingIcons__StyledWrapper",componentId:"sc-a82356cc-0"})`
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
`,w=()=>(0,b.jsx)(v,{children:(0,b.jsx)("div",{className:"marquee",children:(0,b.jsx)("div",{className:"marquee__inner",children:[0,1].map(a=>(0,b.jsx)("div",{className:"marquee__group","aria-hidden":1===a,children:u.map(({name:a,icon:c})=>(0,b.jsxs)("span",{className:"technology",children:[(0,b.jsx)(c,{className:"icon"}),a]},a))},a))})})});a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]  pr-3",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[14px]",children:"MyTechStack"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col min-h-150 md:min-h-124 w-full min-w-0",children:[(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-6 md:p-12",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-secondary font-montserrat mb-6",children:"( My tech Stack )"}),(0,b.jsxs)("p",{className:"text-primary text-[14px] font-montserrat font-light w-full max-w-full min-w-0 wrap-break-word",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I have a strong foundation in HTML, CSS, JavaScript, and TypeScript, and enjoy building clean, responsive, and interactive user interfaces using Tailwind CSS, React, and Next.js. ",(0,b.jsx)("br",{}),"I'm comfortable working with modern frontend workflows, component-based architecture, and API integration. Beyond frontend development, I'm also exploring backend technologies and expanding my experience with Node.js, Python, Hono, and Drizzle ORM,"," ",(0,b.jsx)("br",{}),"learning more about server-side development, database management, and building APIs. I'm always curious about how things work under the hood and enjoy experimenting with new tools and technologies to grow as a developer.",(0,b.jsx)("span",{className:"text-lg",children:" }"})]})]}),(0,b.jsx)("div",{className:"-mt-1",children:(0,b.jsx)(w,{})})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#a5bcd6] flex border-2 border-[#a5bcd6] rounded-t-md ml-64 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]  pr-10",children:"02"}),(0,b.jsx)("p",{className:"text-primary font-roboto-slab text-[16px]",children:"MyTechStack"})]})}),(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-row p-14 items-start pl-40 min-h-[450]",children:[(0,b.jsxs)("div",{className:"bg-[#a5bcd6] flex flex-col p-14 items-start pl-40 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-secondary font-montserrat mb-10",children:"( My tech Stack )"}),(0,b.jsxs)("p",{className:"text-primary text-[18px] font-montserrat font-light w-200",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I have a strong foundation in HTML, CSS, JavaScript, and TypeScript, and enjoy building clean, responsive, and interactive user interfaces using Tailwind CSS, React, and Next.js. ",(0,b.jsx)("br",{}),"I'm comfortable working with modern frontend workflows, component-based architecture, and API integration. Beyond frontend development, I'm also exploring backend technologies and expanding my experience with Node.js, Python, Hono, and Drizzle ORM,"," ",(0,b.jsx)("br",{}),"learning more about server-side development, database management, and building APIs. I'm always curious about how things work under the hood and enjoy experimenting with new tools and technologies to grow as a developer.",(0,b.jsx)("span",{className:"text-xl",children:" }"})]})]}),(0,b.jsx)("div",{className:"pt-20",children:(0,b.jsx)(t,{})})]})]})],43251)},57809,a=>{var b=a.i(43476),c=a.i(46085),d=a.i(25164),e=a.i(97053);let f=e.f.div.withConfig({displayName:"artProjectsCard__StyledWrapper",componentId:"sc-3c334ec-0"})`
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
`,g=()=>(0,b.jsx)(f,{children:(0,b.jsxs)("label",{className:"folder",children:[(0,b.jsx)("input",{type:"checkbox",className:"folder-toggle","aria-label":"Open folder"}),(0,b.jsxs)("div",{className:"folder-stage",children:[(0,b.jsx)("div",{className:"folder-back"}),(0,b.jsxs)("div",{className:"cards",children:[(0,b.jsx)("div",{className:"card card-1",children:(0,b.jsx)(d.default,{src:"/charecters/neso.webp",alt:"neso",className:"card-image",width:164,height:214})}),(0,b.jsx)("div",{className:"card card-2",children:(0,b.jsx)(d.default,{src:"/charecters/redrawing-girl-with-purl-earings.webp",alt:"Art project 2",className:"card-image",width:164,height:214})}),(0,b.jsx)("div",{className:"card card-3",children:(0,b.jsx)(d.default,{src:"/charecters/neso.webp",alt:"Art project 3",className:"card-image",width:164,height:214})})]}),(0,b.jsxs)("div",{className:"flap",children:[(0,b.jsx)("div",{className:"flap-blur"}),(0,b.jsxs)("svg",{width:321,height:241,viewBox:"0 0 321 241",fill:"none",xmlns:"http://www.w3.org/2000/svg",children:[(0,b.jsxs)("g",{filter:"url(#filter0_i_flap)",children:[(0,b.jsx)("path",{d:"M0 25C0 11.1929 11.1929 0 25 0H136.084C143.044 0 149.689 2.90139 154.42 8.00608L178.08 33.5343C182.811 38.639 189.456 41.5404 196.416 41.5404H296C309.807 41.5404 321 52.7333 321 66.5404V216C321 229.807 309.807 241 296 241H25C11.1929 241 0 229.807 0 216V25Z",fill:"var(--flap-fill)",fillOpacity:"var(--flap-fill-opacity)"}),(0,b.jsx)("path",{d:"M25 0.5H136.084C142.905 0.5 149.417 3.3431 154.054 8.3457L177.713 33.874C182.539 39.0808 189.317 42.04 196.416 42.04H296C309.531 42.04 320.5 53.0092 320.5 66.54V216C320.5 229.531 309.531 240.5 296 240.5H25C11.469 240.5 0.5 229.531 0.5 216V25C0.5 11.469 11.469 0.5 25 0.5Z",stroke:"var(--flap-stroke)"})]}),(0,b.jsx)("defs",{children:(0,b.jsxs)("filter",{id:"filter0_i_flap",x:"-25.4",y:"-25.4",width:"371.8",height:"291.8",filterUnits:"userSpaceOnUse",colorInterpolationFilters:"sRGB",children:[(0,b.jsx)("feFlood",{floodOpacity:0,result:"BackgroundImageFix"}),(0,b.jsx)("feBlend",{mode:"normal",in:"SourceGraphic",in2:"BackgroundImageFix",result:"shape"}),(0,b.jsx)("feColorMatrix",{in:"SourceAlpha",type:"matrix",values:"0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0",result:"hardAlpha"}),(0,b.jsx)("feOffset",{}),(0,b.jsx)("feGaussianBlur",{stdDeviation:"2.65"}),(0,b.jsx)("feComposite",{in2:"hardAlpha",operator:"arithmetic",k2:-1,k3:1}),(0,b.jsx)("feColorMatrix",{type:"matrix",values:"0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0.37 0"}),(0,b.jsx)("feBlend",{mode:"normal",in2:"shape",result:"effect1_innerShadow_flap"})]})})]})]})]})]})});a.s(["default",0,()=>(0,c.f)("(max-width: 1024px)",!1)?(0,b.jsxs)("div",{className:"w-full sticky top-0 -mt-12 z-20",children:[(0,b.jsx)("div",{className:"relative h-10 w-45 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-2 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-8 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]  pr-3",children:"03"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[14px]",children:"TheAtrSide"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-col md:flex-row items-start min-h-[450]",children:[(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex-1 flex-col  p-6 md:p-12 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-lg font-semibold text-background font-montserrat mb-6",children:"( The Art Side )"}),(0,b.jsxs)("p",{className:"text-light text-[14px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-lg",children:"{ "}),"I started exploring art and drawing at the age of 12, initially drawn to realism and the challenge of capturing things as they are. Over time, I found myself wanting something more personal, creating characters with their own identities, experimenting with visual storytelling, and developing an artistic style of my own. ",(0,b.jsx)("br",{}),"I'm still exploring, evolving, and refining that style. With a background in Graphic Design, I've also grown familiar with a wide range of creative tools and techniques, from illustration and motion graphics to animation and 3D design using Blender and After Effects."," ",(0,b.jsx)("br",{}),"For me, art is an ongoing process of experimentation, discovery, and finding new ways to express ideas.",(0,b.jsx)("span",{className:"text-lg",children:"} "})]})]}),(0,b.jsx)("div",{className:"flex items-center justify-center mx-12 my-16 md:my-auto",children:(0,b.jsx)(g,{})})]})]}):(0,b.jsxs)("div",{className:"w-full sticky top-0 z-10 -mt-10",children:[(0,b.jsx)("div",{className:"relative h-10 w-70 bg-[#4a2e27] flex border-2 border-[#4a2e27] rounded-t-md ml-128 items-center justify-start",style:{clipPath:"polygon(0 0, 90% 0, 100% 100%, 0 100%)"},children:(0,b.jsxs)("div",{className:"absolute h-10 py-2 px-4 flex w-full",children:[(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]  pr-10",children:"03"}),(0,b.jsx)("p",{className:"text-light font-roboto-slab text-[16px]",children:"TheArtSide"})]})}),(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex flex-row p-14 items-start pl-0 min-h-[450]",children:[(0,b.jsxs)("div",{className:"bg-[#4a2e27] flex-1 flex-col p-14 items-start pl-140 min-h-[450]",children:[(0,b.jsx)("h2",{className:"text-xl font-semibold text-background font-montserrat mb-10",children:"( The Art Side )"}),(0,b.jsxs)("p",{className:"text-light text-[18px] font-montserrat font-light",children:[(0,b.jsx)("span",{className:"text-xl",children:"{ "}),"I started exploring art and drawing at the age of 12, initially drawn to realism and the challenge of capturing things as they are. Over time, I found myself wanting something more personal, creating characters with their own identities, experimenting with visual storytelling, and developing an artistic style of my own. ",(0,b.jsx)("br",{}),"I'm still exploring, evolving, and refining that style. With a background in Graphic Design, I've also grown familiar with a wide range of creative tools and techniques, from illustration and motion graphics to animation and 3D design using Blender and After Effects."," ",(0,b.jsx)("br",{}),"For me, art is an ongoing process of experimentation, discovery, and finding new ways to express ideas.",(0,b.jsx)("span",{className:"text-xl",children:"} "})]})]}),(0,b.jsx)("div",{className:"min-h-[450] flex items-center justify-center mx-14 my-auto",children:(0,b.jsx)(g,{})})]})]})],57809)},5500,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"Image",{enumerable:!0,get:function(){return t}});let d=a.r(55682),e=a.r(90809),f=a.r(43476),g=e._(a.r(71645)),h=d._(a.r(74080)),i=d._(a.r(25633)),j=a.r(8927),k=a.r(65856),l=a.r(49381),m=d._(a.r(1948)),n=a.r(18581);function o(a,b,c,d,e,f,g){let h=a?.src;a&&a["data-loaded-src"]!==h&&(a["data-loaded-src"]=h,("decode"in a?a.decode():Promise.resolve()).catch(()=>{}).then(()=>{if(a.parentElement&&a.isConnected){if("empty"!==b&&e(!0),c?.current){let b=new Event("load");Object.defineProperty(b,"target",{writable:!1,value:a});let d=!1,e=!1;c.current({...b,nativeEvent:b,currentTarget:a,target:a,isDefaultPrevented:()=>d,isPropagationStopped:()=>e,persist:()=>{},preventDefault:()=>{d=!0,b.preventDefault()},stopPropagation:()=>{e=!0,b.stopPropagation()}})}d?.current&&d.current(a)}}))}function p(a){return g.use?{fetchPriority:a}:{fetchpriority:a}}"u"<typeof window&&(globalThis.__NEXT_IMAGE_IMPORTED=!0);let q="u"<typeof window?g.useEffect:g.useLayoutEffect,r=(0,g.forwardRef)(({src:a,srcSet:b,sizes:c,height:d,width:e,decoding:h,className:i,style:j,fetchPriority:k,placeholder:l,loading:m,unoptimized:r,fill:s,onLoadRef:t,onLoadingCompleteRef:u,setBlurComplete:v,setShowAltText:w,sizesInput:x,onLoad:y,onError:z,...A},B)=>{let C=(0,g.useRef)(!1),D=(0,g.useRef)(null);q(()=>{let{current:a}=C,{current:b}=D;a||null===b||(z&&(b.src=b.src),b.complete&&o(b,l,t,u,v,r,x),C.current=!0)},[a,l,t,u,z,r,x]);let E=(0,n.useMergedRef)(B,D);return(0,f.jsx)("img",{...A,...p(k),loading:m,width:e,height:d,decoding:h,"data-nimg":s?"fill":"1",className:i,style:j,sizes:c,srcSet:b,src:a,ref:E,onLoad:a=>{o(a.currentTarget,l,t,u,v,r,x)},onError:a=>{w(!0),"empty"!==l&&v(!0),z&&z(a)}})});function s({isAppRouter:a,imgAttributes:b}){let c={as:"image",imageSrcSet:b.srcSet,imageSizes:b.sizes,crossOrigin:b.crossOrigin,referrerPolicy:b.referrerPolicy,...p(b.fetchPriority)};return a&&h.default.preload?(h.default.preload(b.src,c),null):(0,f.jsx)(i.default,{children:(0,f.jsx)("link",{rel:"preload",href:b.srcSet?void 0:b.src,...c},"__nimg-"+b.src+b.srcSet+b.sizes)})}let t=(0,g.forwardRef)((a,b)=>{let c=(0,g.useContext)(k.RouterContext),d=(0,l.useImageConfig)(),{onLoad:e,onLoadingComplete:h}=a,i=(0,g.useRef)(e);(0,g.useEffect)(()=>{i.current=e},[e]);let n=(0,g.useRef)(h);(0,g.useEffect)(()=>{n.current=h},[h]);let[o,p]=(0,g.useState)(!1),[q,t]=(0,g.useState)(!1),{props:u,meta:v}=(0,j.getImgProps)(a,{defaultLoader:m.default,imgConf:d,blurComplete:o,showAltText:q});return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(r,{...u,unoptimized:v.unoptimized,placeholder:v.placeholder,fill:v.fill,onLoadRef:i,onLoadingCompleteRef:n,setBlurComplete:p,setShowAltText:t,sizesInput:a.sizes,ref:b}),v.preload?(0,f.jsx)(s,{isAppRouter:!c,imgAttributes:u}):null]})});("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},25164,a=>{var b=a.i(5500);a.s(["default",()=>b.Image])},49381,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"useImageConfig",{enumerable:!0,get:function(){return h}});let d=a.r(71645),e=a.r(87690),f=a.r(18556),g={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],qualities:[75],path:"/_next/image/",loader:"default",dangerouslyAllowSVG:!1,unoptimized:!0};function h(){let a=(0,d.useContext)(f.ImageConfigContext);return(0,e.prepareImageConfig)(g,a)}("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},70965,(a,b,c)=>{function d(a,b){let c=a||75;return b?.qualities?.length?b.qualities.reduce((a,b)=>Math.abs(b-c)<Math.abs(a-c)?b:a,b.qualities[0]):c}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"findClosestQuality",{enumerable:!0,get:function(){return d}})},8927,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImgProps",{enumerable:!0,get:function(){return i}});let d=a.r(43369),e=a.r(88143),f=["-moz-initial","fill","none","scale-down",void 0];function g(a){return void 0!==a.default}function h(a){return void 0===a?a:"number"==typeof a?Number.isFinite(a)?a:0/0:"string"==typeof a&&/^[0-9]+$/.test(a)?parseInt(a,10):0/0}function i({src:a,sizes:b,unoptimized:c=!1,priority:j=!1,preload:k=!1,loading:l,className:m,quality:n,width:o,height:p,fill:q=!1,style:r,overrideSrc:s,onLoad:t,onLoadingComplete:u,placeholder:v="empty",blurDataURL:w,fetchPriority:x,decoding:y="async",layout:z,objectFit:A,objectPosition:B,lazyBoundary:C,lazyRoot:D,...E},F){var G;let H,I,{imgConf:J,showAltText:K,blurComplete:L,defaultLoader:M}=F;if(void 0===M)throw Error("images.loaderFile detected but the file is missing default export.\nRead more: https://nextjs.org/docs/messages/invalid-images-config");let N=E.loader||M;delete E.loader,delete E.srcSet;let O="__next_img_default"in N;if(O){if("custom"===J.loader)throw Error(`Image with src "${a}" is missing "loader" prop.
Read more: https://nextjs.org/docs/messages/next-image-missing-loader`)}else{let a=N;N=b=>{let{config:c,...d}=b;return a(d)}}if(z){"fill"===z&&(q=!0);let a={intrinsic:{maxWidth:"100%",height:"auto"},responsive:{width:"100%",height:"auto"}}[z];a&&(r={...r,...a});let c={responsive:"100vw",fill:"100vw"}[z];c&&!b&&(b=c)}let P="",Q=h(o),R=h(p);if((G=a)&&"object"==typeof G&&(g(G)||void 0!==G.src)){let b=g(a)?a.default:a;if(!b.src)throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include src. Received ${JSON.stringify(b)}`);if(!b.height||!b.width)throw Error(`An object should only be passed to the image component src parameter if it comes from a static image import. It must include height and width. Received ${JSON.stringify(b)}`);if(H=b.blurWidth,I=b.blurHeight,w=w||b.blurDataURL,P=b.src,!q)if(Q||R){if(Q&&!R){let a=Q/b.width;R=Math.round(b.height*a)}else if(!Q&&R){let a=R/b.height;Q=Math.round(b.width*a)}}else Q=b.width,R=b.height}let S=!j&&!k&&("lazy"===l||void 0===l);(!(a="string"==typeof a?a:P)||a.startsWith("data:")||a.startsWith("blob:"))&&(c=!0,S=!1),J.unoptimized&&(c=!0),O&&!J.dangerouslyAllowSVG&&a.split("?",1)[0].endsWith(".svg")&&(c=!0);let T=h(n),U=Object.assign(q?{position:"absolute",height:"100%",width:"100%",left:0,top:0,right:0,bottom:0,objectFit:A,objectPosition:B}:{},K?{}:{color:"transparent"},r),V=L||"empty"===v?null:"blur"===v?`url("data:image/svg+xml;charset=utf-8,${(0,e.getImageBlurSvg)({widthInt:Q,heightInt:R,blurWidth:H,blurHeight:I,blurDataURL:w||"",objectFit:U.objectFit})}")`:`url("${v}")`,W=f.includes(U.objectFit)?"fill"===U.objectFit?"100% 100%":"cover":U.objectFit,X=V?{backgroundSize:W,backgroundPosition:U.objectPosition||"50% 50%",backgroundRepeat:"no-repeat",backgroundImage:V}:{},Y=function({config:a,src:b,unoptimized:c,width:e,quality:f,sizes:g,loader:h}){if(c){if(b.startsWith("/")&&!b.startsWith("//")){let a=(0,d.getDeploymentId)();if(b.includes("/_next/static/immutable")&&!(0,d.getAssetToken)())a=void 0;else if(a){let c=b.indexOf("?");if(-1!==c){let d=new URLSearchParams(b.slice(c+1));d.get("dpl")||(d.append("dpl",a),b=b.slice(0,c)+"?"+d.toString())}else b+=`?dpl=${a}`}}return{src:b,srcSet:void 0,sizes:void 0}}let{widths:i,kind:j}=function({deviceSizes:a,allSizes:b},c,d){if(d){let c=/(^|\s)(1?\d?\d)vw/g,e=[];for(let a;a=c.exec(d);)e.push(parseInt(a[2]));if(e.length){let c=.01*Math.min(...e);return{widths:b.filter(b=>b>=a[0]*c),kind:"w"}}return{widths:b,kind:"w"}}return"number"!=typeof c?{widths:a,kind:"w"}:{widths:[...new Set([c,2*c].map(a=>b.find(b=>b>=a)||b[b.length-1]))],kind:"x"}}(a,e,g),k=i.length-1;return{sizes:g||"w"!==j?g:"100vw",srcSet:i.map((c,d)=>`${h({config:a,src:b,quality:f,width:c})} ${"w"===j?c:d+1}${j}`).join(", "),src:h({config:a,src:b,quality:f,width:i[k]})}}({config:J,src:a,unoptimized:c,width:Q,quality:T,sizes:b,loader:N}),Z=S?"lazy":l;return{props:{...E,loading:Z,fetchPriority:x,width:Q,height:R,decoding:y,className:m,style:{...U,...X},sizes:Y.sizes,srcSet:Y.srcSet,src:s||Y.src},meta:{unoptimized:c,preload:k||j,placeholder:v,fill:q}}}},25633,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={default:function(){return p},defaultHead:function(){return l}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=a.r(55682),g=a.r(90809),h=a.r(43476),i=g._(a.r(71645)),j=f._(a.r(98879)),k=a.r(42732);function l(){return[(0,h.jsx)("meta",{charSet:"utf-8"},"charset"),(0,h.jsx)("meta",{name:"viewport",content:"width=device-width"},"viewport")]}function m(a,b){return"string"==typeof b||"number"==typeof b?a:b.type===i.default.Fragment?a.concat(i.default.Children.toArray(b.props.children).reduce((a,b)=>"string"==typeof b||"number"==typeof b?a:a.concat(b),[])):a.concat(b)}let n=["name","httpEquiv","charSet","itemProp"];function o(a){let b,c,d,e;return a.reduce(m,[]).reverse().concat(l().reverse()).filter((b=new Set,c=new Set,d=new Set,e={},a=>{let f=!0,g=!1;if(a.key&&"number"!=typeof a.key&&a.key.indexOf("$")>0){g=!0;let c=a.key.slice(a.key.indexOf("$")+1);b.has(c)?f=!1:b.add(c)}switch(a.type){case"title":case"base":c.has(a.type)?f=!1:c.add(a.type);break;case"meta":for(let b=0,c=n.length;b<c;b++){let c=n[b];if(a.props.hasOwnProperty(c))if("charSet"===c)d.has(c)?f=!1:d.add(c);else{let b=a.props[c],d=e[c]||new Set;("name"!==c||!g)&&d.has(b)?f=!1:(d.add(b),e[c]=d)}}}return f})).reverse().map((a,b)=>{let c=a.key||b;return i.default.cloneElement(a,{key:c})})}let p=function({children:a}){let b=(0,i.useContext)(k.HeadManagerContext);return(0,h.jsx)(j.default,{reduceComponentsToState:o,headManager:b,children:a})};("function"==typeof c.default||"object"==typeof c.default&&null!==c.default)&&void 0===c.default.__esModule&&(Object.defineProperty(c.default,"__esModule",{value:!0}),Object.assign(c.default,c),b.exports=c.default)},88143,(a,b,c)=>{function d({widthInt:a,heightInt:b,blurWidth:c,blurHeight:e,blurDataURL:f,objectFit:g}){let h=c?40*c:a,i=e?40*e:b,j=h&&i?`viewBox='0 0 ${h} ${i}'`:"";return`%3Csvg xmlns='http://www.w3.org/2000/svg' ${j}%3E%3Cfilter id='b' color-interpolation-filters='sRGB'%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3CfeColorMatrix values='1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 100 -1' result='s'/%3E%3CfeFlood x='0' y='0' width='100%25' height='100%25'/%3E%3CfeComposite operator='out' in='s'/%3E%3CfeComposite in2='SourceGraphic'/%3E%3CfeGaussianBlur stdDeviation='20'/%3E%3C/filter%3E%3Cimage width='100%25' height='100%25' x='0' y='0' preserveAspectRatio='${j?"none":"contain"===g?"xMidYMid":"cover"===g?"xMidYMid slice":"none"}' style='filter: url(%23b);' href='${f}'/%3E%3C/svg%3E`}Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"getImageBlurSvg",{enumerable:!0,get:function(){return d}})},18556,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"ImageConfigContext",{enumerable:!0,get:function(){return f}});let d=a.r(55682)._(a.r(71645)),e=a.r(87690),f=d.default.createContext(e.imageConfigDefault)},87690,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0});var d={VALID_LOADERS:function(){return f},imageConfigDefault:function(){return j},prepareImageConfig:function(){return i}};for(var e in d)Object.defineProperty(c,e,{enumerable:!0,get:d[e]});let f=["default","imgix","cloudinary","akamai","custom"],g={},h=new WeakMap;function i(a,b){let c=a??g,d=b??g,e=h.get(c);if(e){let a=e.get(d);if(a)return a}let f=a||b||j,i=[...f.deviceSizes].sort((a,b)=>a-b),k=[...f.imageSizes],l={deviceSizes:i,imageSizes:k,allSizes:[...i,...k].sort((a,b)=>a-b),qualities:void 0===f.qualities?void 0:[...f.qualities].sort((a,b)=>a-b),path:f.path,loader:f.loader,dangerouslyAllowSVG:f.dangerouslyAllowSVG,unoptimized:f.unoptimized,domains:f.domains,remotePatterns:f.remotePatterns,localPatterns:"u"<typeof window&&void 0!==b?b.localPatterns:f.localPatterns,output:f.output};return e||(e=new WeakMap,h.set(c,e)),e.set(d,l),l}let j={deviceSizes:[640,750,828,1080,1200,1920,2048,3840],imageSizes:[32,48,64,96,128,256,384],path:"/_next/image",loader:"default",loaderFile:"",domains:[],disableStaticImages:!1,minimumCacheTTL:14400,formats:["image/webp"],maximumDiskCacheSize:void 0,maximumRedirects:3,maximumResponseBody:5e7,dangerouslyAllowLocalIP:!1,dangerouslyAllowSVG:!1,contentSecurityPolicy:"script-src 'none'; frame-src 'none'; sandbox;",contentDispositionType:"attachment",localPatterns:void 0,remotePatterns:[],qualities:[75],unoptimized:!1,customCacheHandler:!1}},1948,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return g}});let d=a.r(70965),e=a.r(43369);function f({config:a,src:b,width:c,quality:g}){let h=(0,e.getDeploymentId)();if(b.startsWith("/")&&!b.startsWith("//"))if(b.includes("/_next/static/immutable")&&!(0,e.getAssetToken)())h=void 0;else{let a=b.indexOf("?");if(-1!==a){let c=new URLSearchParams(b.slice(a+1)),d=c.get("dpl");if(d){h=d,c.delete("dpl");let e=c.toString();b=b.slice(0,a)+(e?"?"+e:"")}}}if(b.startsWith("/")&&b.includes("?")&&a.localPatterns?.length===1&&"**"===a.localPatterns[0].pathname&&""===a.localPatterns[0].search)throw Error(`Image with src "${b}" is using a query string which is not configured in images.localPatterns.
Read more: https://nextjs.org/docs/messages/next-image-unconfigured-localpatterns`);let i=(0,d.findClosestQuality)(g,a);return`${a.path}?url=${encodeURIComponent(b)}&w=${c}&q=${i}${b.startsWith("/")&&h?`&dpl=${h}`:""}`}f.__next_img_default=!0;let g=f},65856,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"RouterContext",{enumerable:!0,get:function(){return d}});let d=(a.r(55682)._(a.r(71645))).default.createContext(null)},98879,(a,b,c)=>{Object.defineProperty(c,"__esModule",{value:!0}),Object.defineProperty(c,"default",{enumerable:!0,get:function(){return h}});let d=a.r(71645),e="u"<typeof window,f=e?()=>{}:d.useLayoutEffect,g=e?()=>{}:d.useEffect;function h(a){let{headManager:b,reduceComponentsToState:c}=a;function h(){if(b&&b.mountedInstances){let a=d.Children.toArray(Array.from(b.mountedInstances).filter(Boolean));b.updateHead(c(a))}}return e&&(b?.mountedInstances?.add(a.children),h()),f(()=>(b?.mountedInstances?.add(a.children),()=>{b?.mountedInstances?.delete(a.children)})),f(()=>(b&&(b._pendingUpdate=h),()=>{b&&(b._pendingUpdate=h)})),g(()=>(b&&b._pendingUpdate&&(b._pendingUpdate(),b._pendingUpdate=null),()=>{b&&b._pendingUpdate&&(b._pendingUpdate(),b._pendingUpdate=null)})),null}}]);})()