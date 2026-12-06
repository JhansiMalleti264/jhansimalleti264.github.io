(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,20325,e=>{"use strict";var t=e.i(43476),i=e.i(72520),r=e.i(24006),s=e.i(46932),a=e.i(22016),n=e.i(15057);let o=(0,e.i(75254).default)("file-text",[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);var l=e.i(88653),h=e.i(71645),g=e.i(61664);let u=[.22,1,.36,1];function p(){let[e,i]=(0,h.useState)(!1);return(0,t.jsx)(s.motion.a,{href:g.RESUME_URL,target:"_blank",rel:"noopener noreferrer",layout:!0,onHoverStart:()=>i(!0),onHoverEnd:()=>i(!1),onFocus:()=>i(!0),onBlur:()=>i(!1),"aria-label":e?"View Resume PDF in new tab":"Resume",transition:{layout:{duration:.55,ease:u}},style:{borderRadius:12},className:"focus-ring relative inline-flex h-11 cursor-pointer items-center justify-center bg-foreground px-5 text-sm font-medium text-background",children:(0,t.jsx)(s.motion.span,{layout:"position",className:"relative inline-flex items-center",children:(0,t.jsx)(l.AnimatePresence,{initial:!1,mode:"popLayout",children:e?(0,t.jsxs)(s.motion.span,{layout:"position",initial:{opacity:0,filter:"blur(8px)"},animate:{opacity:1,filter:"blur(0px)"},exit:{opacity:0,filter:"blur(8px)"},transition:{duration:.35,ease:u},className:"inline-flex items-center gap-2 whitespace-nowrap",children:[(0,t.jsx)(n.ArrowUpRight,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),(0,t.jsx)("span",{children:"View Resume"})]},"view-resume"):(0,t.jsxs)(s.motion.span,{layout:"position",initial:{opacity:0,filter:"blur(8px)"},animate:{opacity:1,filter:"blur(0px)"},exit:{opacity:0,filter:"blur(8px)"},transition:{duration:.35,ease:u},className:"inline-flex items-center gap-2 whitespace-nowrap",children:[(0,t.jsx)(o,{className:"h-4 w-4 shrink-0","aria-hidden":"true"}),(0,t.jsx)("span",{children:"Resume"})]},"resume")})})})}let m=[.22,1,.36,1];function d(){return(0,t.jsx)(r.LayoutGroup,{children:(0,t.jsxs)(s.motion.div,{layout:!0,transition:{layout:{duration:.55,ease:m}},className:"mt-2 flex flex-wrap items-center gap-3",children:[(0,t.jsx)(p,{}),(0,t.jsx)(s.motion.div,{layout:!0,transition:{layout:{duration:.55,ease:m}},children:(0,t.jsxs)(a.default,{href:"/projects",className:"border border-foreground/5 focus-ring group inline-flex cursor-pointer items-center gap-2 rounded-xl bg-background px-5 py-2.5 text-sm font-medium text-foreground shadow-2xl transition-colors hover:bg-foreground/4",children:["View My Work",(0,t.jsx)(i.ArrowRight,{className:"h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5","aria-hidden":"true"})]})})]})})}e.s(["HeroCtas",()=>d],20325)},14281,e=>{"use strict";var t=e.i(43476),i=e.i(71645),r=e.i(21663),s=e.i(56850),a=e.i(80075),n=e.i(53604),o=e.i(37821);let l=new Uint8Array(4),h=1;class g{constructor(e,{image:t,target:i=e.TEXTURE_2D,type:r=e.UNSIGNED_BYTE,format:s=e.RGBA,internalFormat:a=s,wrapS:n=e.CLAMP_TO_EDGE,wrapT:o=e.CLAMP_TO_EDGE,wrapR:l=e.CLAMP_TO_EDGE,generateMipmaps:g=i===(e.TEXTURE_2D||e.TEXTURE_CUBE_MAP),minFilter:u=g?e.NEAREST_MIPMAP_LINEAR:e.LINEAR,magFilter:p=e.LINEAR,premultiplyAlpha:m=!1,unpackAlignment:d=4,flipY:c=i==(e.TEXTURE_2D||e.TEXTURE_3D),anisotropy:f=0,level:v=0,width:x,height:w=x,length:y=1}={}){this.gl=e,this.id=h++,this.image=t,this.target=i,this.type=r,this.format=s,this.internalFormat=a,this.minFilter=u,this.magFilter=p,this.wrapS=n,this.wrapT=o,this.wrapR=l,this.generateMipmaps=g,this.premultiplyAlpha=m,this.unpackAlignment=d,this.flipY=c,this.anisotropy=Math.min(f,this.gl.renderer.parameters.maxAnisotropy),this.level=v,this.width=x,this.height=w,this.length=y,this.texture=this.gl.createTexture(),this.store={image:null},this.glState=this.gl.renderer.state,this.state={},this.state.minFilter=this.gl.NEAREST_MIPMAP_LINEAR,this.state.magFilter=this.gl.LINEAR,this.state.wrapS=this.gl.REPEAT,this.state.wrapT=this.gl.REPEAT,this.state.anisotropy=0}bind(){this.glState.textureUnits[this.glState.activeTextureUnit]!==this.id&&(this.gl.bindTexture(this.target,this.texture),this.glState.textureUnits[this.glState.activeTextureUnit]=this.id)}update(e=0){let t=!(this.image===this.store.image&&!this.needsUpdate);if((t||this.glState.textureUnits[e]!==this.id)&&(this.gl.renderer.activeTexture(e),this.bind()),t){if(this.needsUpdate=!1,this.flipY!==this.glState.flipY&&(this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL,this.flipY),this.glState.flipY=this.flipY),this.premultiplyAlpha!==this.glState.premultiplyAlpha&&(this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,this.premultiplyAlpha),this.glState.premultiplyAlpha=this.premultiplyAlpha),this.unpackAlignment!==this.glState.unpackAlignment&&(this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT,this.unpackAlignment),this.glState.unpackAlignment=this.unpackAlignment),this.minFilter!==this.state.minFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MIN_FILTER,this.minFilter),this.state.minFilter=this.minFilter),this.magFilter!==this.state.magFilter&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_MAG_FILTER,this.magFilter),this.state.magFilter=this.magFilter),this.wrapS!==this.state.wrapS&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_S,this.wrapS),this.state.wrapS=this.wrapS),this.wrapT!==this.state.wrapT&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_T,this.wrapT),this.state.wrapT=this.wrapT),this.wrapR!==this.state.wrapR&&(this.gl.texParameteri(this.target,this.gl.TEXTURE_WRAP_R,this.wrapR),this.state.wrapR=this.wrapR),this.anisotropy&&this.anisotropy!==this.state.anisotropy&&(this.gl.texParameterf(this.target,this.gl.renderer.getExtension("EXT_texture_filter_anisotropic").TEXTURE_MAX_ANISOTROPY_EXT,this.anisotropy),this.state.anisotropy=this.anisotropy),this.image){if(this.image.width&&(this.width=this.image.width,this.height=this.image.height),this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,this.level,this.internalFormat,this.format,this.type,this.image[e]);else if(ArrayBuffer.isView(this.image))this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,this.image):(this.target===this.gl.TEXTURE_2D_ARRAY||this.target===this.gl.TEXTURE_3D)&&this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);else if(this.image.isCompressedTexture)for(let e=0;e<this.image.length;e++)this.gl.compressedTexImage2D(this.target,e,this.internalFormat,this.image[e].width,this.image[e].height,0,this.image[e].data);else this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.format,this.type,this.image):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,this.image);if(this.generateMipmaps){var i,r;this.gl.renderer.isWebgl2||((i=this.image.width)&i-1)==0&&((r=this.image.height)&r-1)==0?this.gl.generateMipmap(this.target):(this.generateMipmaps=!1,this.wrapS=this.wrapT=this.gl.CLAMP_TO_EDGE,this.minFilter=this.gl.LINEAR)}this.onUpdate&&this.onUpdate()}else if(this.target===this.gl.TEXTURE_CUBE_MAP)for(let e=0;e<6;e++)this.gl.texImage2D(this.gl.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,l);else this.width?this.target===this.gl.TEXTURE_2D?this.gl.texImage2D(this.target,this.level,this.internalFormat,this.width,this.height,0,this.format,this.type,null):this.gl.texImage3D(this.target,this.level,this.internalFormat,this.width,this.height,this.length,0,this.format,this.type,null):this.gl.texImage2D(this.target,0,this.gl.RGBA,1,1,0,this.gl.RGBA,this.gl.UNSIGNED_BYTE,l);this.store.image=this.image}}}let u=`
attribute vec2 position;
varying vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}
`,p=`
precision highp float;

uniform sampler2D uTexA;
uniform sampler2D uTexB;
uniform float uProgress;
uniform float uTime;
uniform vec2 uResolution;
uniform vec2 uImageSize;
uniform vec2 uOrigin;
uniform vec2 uDirection;

varying vec2 vUv;

vec2 coverUv(vec2 uv) {
  vec2 ratio = vec2(
    min((uResolution.x / uResolution.y) / (uImageSize.x / uImageSize.y), 1.0),
    min((uResolution.y / uResolution.x) / (uImageSize.y / uImageSize.x), 1.0)
  );
  return vec2(
    uv.x * ratio.x + (1.0 - ratio.x) * 0.5,
    uv.y * ratio.y + (1.0 - ratio.y) * 0.5
  );
}

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p *= 2.0;
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 uv = vUv;
  vec2 baseUv = coverUv(uv);

  float p = uProgress;
  float bell = 4.0 * p * (1.0 - p);

  vec2 dir = normalize(uDirection + vec2(0.0001));
  float along = dot(uv - uOrigin, dir);
  float distGradient = (along + 1.4) / 2.8;

  float warpLow = fbm(uv * 1.8 + uTime * 0.05) - 0.5;
  float warpHi = fbm(uv * 5.5 - uTime * 0.04 + 13.0) - 0.5;
  float warp = warpLow * 0.55 + warpHi * 0.18;

  float field = distGradient + warp;

  float remapped = mix(-0.25, 1.25, p);
  float edgeWidth = 0.07;
  float mask = smoothstep(remapped - edgeWidth, remapped + edgeWidth, field);
  mask = 1.0 - mask;

  vec2 perp = vec2(-dir.y, dir.x);
  float ripplePhase = (field - remapped) * 14.0;
  float ripple = sin(ripplePhase) * 0.5 + 0.5;
  float edgeBand = 1.0 - smoothstep(0.0, edgeWidth * 1.6, abs(field - remapped));
  float pushAmount = ripple * edgeBand * 0.025 * bell;
  vec2 pushUv = uv + perp * pushAmount;
  vec2 baseUvA = coverUv(pushUv);
  vec2 baseUvB = coverUv(pushUv);

  vec4 texA = texture2D(uTexA, baseUvA);
  vec4 texB = texture2D(uTexB, baseUvB);

  vec4 color = mix(texA, texB, mask);

  float darken = edgeBand * 0.35 * bell;
  color.rgb *= 1.0 - darken;

  gl_FragColor = color;
}
`;function m({srcA:e,srcB:l,alt:h,className:m}){let d=(0,i.useRef)(null),[c,f]=(0,i.useState)(!1),v=(0,i.useRef)(!1),x=(0,i.useRef)(0),w=(0,i.useRef)([.5,.5]),y=(0,i.useRef)([1,0]),E=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t=d.current;if(!t)return;let i=new r.Renderer({alpha:!0,premultipliedAlpha:!1,dpr:Math.min(window.devicePixelRatio||1,2)}),h=i.gl,m=h.canvas;m.style.width="100%",m.style.height="100%",m.style.display="block",t.appendChild(m);let c=new o.Transform,T=new g(h,{generateMipmaps:!1}),R=new g(h,{generateMipmaps:!1}),b=[1,1],A=(e,t)=>new Promise((i,r)=>{let s=new Image;s.crossOrigin="anonymous",s.onload=()=>{t.image=s,b[0]=s.naturalWidth,b[1]=s.naturalHeight,i()},s.onerror=r,s.src=e}),_=new n.Triangle(h),U=new s.Program(h,{vertex:u,fragment:p,uniforms:{uTexA:{value:T},uTexB:{value:R},uProgress:{value:0},uTime:{value:0},uResolution:{value:[1,1]},uImageSize:{value:b},uOrigin:{value:[.5,.5]},uDirection:{value:[1,0]}},transparent:!0});new a.Mesh(h,{geometry:_,program:U}).setParent(c);let P=()=>{let e=t.clientWidth,r=t.clientHeight;i.setSize(e,r),m.style.width="100%",m.style.height="100%",U.uniforms.uResolution.value=[e*i.dpr,r*i.dpr]},I=new ResizeObserver(P);I.observe(t),P();let N=0,S=performance.now(),k=0,j=!0,D=()=>{if(!j)return;let e=performance.now(),t=Math.min((e-S)/1e3,.05);S=e,k+=t;let r=+!!v.current,s=1-Math.exp(-(v.current?2.4:2)*t);x.current+=(r-x.current)*s,U.uniforms.uTime.value=k,U.uniforms.uProgress.value=x.current,U.uniforms.uOrigin.value=w.current,U.uniforms.uDirection.value=y.current,U.uniforms.uImageSize.value=b,i.render({scene:c}),N=requestAnimationFrame(D)};Promise.all([A(e,T),A(l,R)]).then(()=>{f(!0),S=performance.now(),D()}).catch(()=>{f(!1)});let M=(e,t)=>{let i=1-e,r=Math.min(e,i,t,1-t);return r===e?[1,0]:r===i?[-1,0]:r===t?[0,1]:[0,-1]},F=e=>{let i=t.getBoundingClientRect(),r=(e.clientX-i.left)/i.width,s=1-(e.clientY-i.top)/i.height;w.current=[r,s],y.current=M(r,s),E.current={x:r,y:s,t:performance.now()},v.current=!0},B=e=>{let i=t.getBoundingClientRect(),r=(e.clientX-i.left)/i.width,s=1-(e.clientY-i.top)/i.height;w.current=[r,s],y.current=M(r,s).map(e=>-e),v.current=!1},L=e=>{let i=t.getBoundingClientRect(),r=(e.clientX-i.left)/i.width,s=1-(e.clientY-i.top)/i.height,a=E.current;if(a&&performance.now()-a.t<80&&x.current<.15){let e=r-a.x,t=s-a.y,i=Math.hypot(e,t);i>.01&&(y.current=[e/i,t/i])}E.current={x:r,y:s,t:performance.now()}};return t.addEventListener("pointerenter",F),t.addEventListener("pointerleave",B),t.addEventListener("pointermove",L),()=>{j=!1,cancelAnimationFrame(N),I.disconnect(),t.removeEventListener("pointerenter",F),t.removeEventListener("pointerleave",B),t.removeEventListener("pointermove",L);let e=h.getExtension("WEBGL_lose_context");e&&e.loseContext(),m.parentNode===t&&t.removeChild(m)}},[e,l]),(0,t.jsx)("div",{ref:d,role:"img","aria-label":h,className:m,style:{position:"relative",width:"100%",height:"100%",filter:"grayscale(100%)"},children:c?null:(0,t.jsx)("img",{src:e,alt:h,draggable:!1,className:"absolute inset-0 h-full w-full select-none object-cover"})})}e.s(["PortraitMorph",()=>m],14281)},87479,e=>{"use strict";var t=e.i(43476),i=e.i(46932),r=e.i(8652);let s=[.22,1,.36,1],a=[{step:"01",title:"Discover",description:"Understanding the problem, target users, requirements, and project goals.",keywords:["Problem framing","Stakeholders","Goals"]},{step:"02",title:"Research",description:"Exploring user needs, competitors, references, and opportunities.",keywords:["User interviews","Competitive analysis","Insights"]},{step:"03",title:"Define",description:"Organizing insights, identifying user problems, and planning user flows and information architecture.",keywords:["User flows","IA","Problem statement"]},{step:"04",title:"Design",description:"Creating wireframes, visual interfaces, design systems, and interactive prototypes in Figma.",keywords:["Wireframes","Prototypes","Design system"]},{step:"05",title:"Refine",description:"Reviewing designs, gathering feedback, testing usability, and improving the overall experience.",keywords:["Usability testing","Feedback","Iteration"]}];function n(){let e=(0,r.useReducedMotion)();return(0,t.jsx)("section",{id:"design-process",className:"relative w-full",children:(0,t.jsxs)("div",{className:"mx-auto w-full max-w-275 px-6 sm:px-10",children:[(0,t.jsxs)(i.motion.div,{initial:!e&&{opacity:0,y:16},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.35},transition:{duration:.7,ease:s},className:"flex flex-col items-center gap-4 pt-6 pb-10 text-center sm:pt-10 sm:pb-14",children:[(0,t.jsx)("h2",{className:"font-serif text-[2.5rem] leading-[1.05] font-medium tracking-tight text-foreground md:text-[3rem] lg:text-[3.5rem]",children:"Design process"}),(0,t.jsx)("p",{className:"max-w-[36ch] text-[18px] leading-[1.45] tracking-tight text-foreground/65 sm:text-[20px]",children:"How I move from early discovery to refined, validated experiences."})]}),(0,t.jsx)(i.motion.div,{initial:!e&&{opacity:0,y:18},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.15},transition:{duration:.75,ease:s},className:"rounded-4xl border border-foreground/8 bg-foreground/2 p-4 dark:bg-foreground/4 sm:p-6",children:(0,t.jsx)("ol",{className:"relative flex flex-col gap-2",children:a.map((r,n)=>{let o=n===a.length-1;return(0,t.jsxs)(i.motion.li,{initial:!e&&{opacity:0,y:14},whileInView:{opacity:1,y:0},viewport:{once:!0,amount:.25},transition:{duration:.6,delay:e?0:.06+.09*n,ease:s},className:"group relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 rounded-2xl p-3 transition-colors duration-300 ease-out hover:bg-background/85 sm:p-4",children:[(0,t.jsxs)("div",{className:"relative flex justify-center",children:[(0,t.jsx)(i.motion.span,{initial:!e&&{scale:.84,opacity:0},whileInView:{scale:1,opacity:1},viewport:{once:!0,amount:.25},transition:{duration:.5,delay:e?0:.1+.09*n,ease:s},className:"relative z-10 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-foreground/15 bg-background font-mono text-[12px] font-semibold text-foreground/65 transition-all duration-300 ease-out group-hover:scale-105 group-hover:border-foreground group-hover:bg-foreground group-hover:text-background group-hover:shadow-sm",children:r.step}),o?null:(0,t.jsx)(i.motion.span,{"aria-hidden":"true",initial:!e&&{scaleY:0,opacity:0},whileInView:{scaleY:1,opacity:1},viewport:{once:!0,amount:.2},transition:{duration:.55,delay:e?0:.18+.09*n,ease:s},style:{transformOrigin:"top"},className:"pointer-events-none absolute top-10 -bottom-8 left-1/2 w-px -translate-x-1/2 bg-foreground/12 transition-colors duration-300 ease-out group-hover:bg-foreground/30 sm:-bottom-10"})]}),(0,t.jsxs)("div",{className:"min-w-0",children:[(0,t.jsx)("h3",{className:"font-serif text-[1.35rem] leading-tight font-medium tracking-tight text-foreground transition-transform duration-300 ease-out group-hover:translate-x-0.5 sm:text-[1.5rem]",children:r.title}),(0,t.jsx)("p",{className:"mt-1 text-[14px] leading-[1.6] tracking-tight text-foreground/70 transition-colors duration-300 ease-out group-hover:text-foreground/85 sm:text-[15px]",children:r.description}),(0,t.jsx)("ul",{className:"mt-3 flex flex-wrap gap-2",children:r.keywords.map(e=>(0,t.jsx)("li",{className:"rounded-full border border-foreground/8 bg-background px-3 py-1 font-mono text-[11px] tracking-tight text-foreground/60 transition-colors duration-300 ease-out group-hover:border-foreground/15 group-hover:text-foreground/80",children:e},e))})]})]},r.step)})})})]})})}e.s(["DesignProcess",()=>n])}]);