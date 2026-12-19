import{C as e,D as t,_ as n,a as r,d as i,n as a,r as o,t as s,w as c,y as l}from"./three.module.B8rMvT88.js";var u=`// 地形の点。南北の両側で同じ描き方をする（aSide は離す向きだけに使う）。
attribute float aElev;
attribute float aSide;
attribute float aRand;
uniform float uGap;
uniform vec2 uGapDir;
uniform float uIntro;
uniform float uSize;
uniform float uScale;
varying float vElev;
varying float vVis;

void main() {
  vec3 p = position;
  p.xz += uGapDir * aSide * uGap;
  float h1 = fract(sin(aRand * 127.1) * 43758.5453);
  float h2 = fract(sin(aRand * 311.7) * 24634.6345);
  float h3 = fract(sin(aRand * 74.7) * 13758.1234);
  vec3 scattered = vec3((h1 - 0.5) * 24.0, 0.6 + h2 * 7.0, (h3 - 0.5) * 24.0);
  float t = clamp(uIntro * 1.7 - aRand * 0.7, 0.0, 1.0);
  t = 1.0 - pow(1.0 - t, 3.0);
  p = mix(scattered, p, t);
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * uScale * (0.7 + aElev * 1.2) / -mv.z, 1.0, 5.0 * uScale);
  vElev = aElev;
  vVis = 0.3 + 0.7 * t;
}
`,d=`uniform vec3 uLowNight;
uniform vec3 uHighNight;
uniform vec3 uLowDay;
uniform vec3 uHighDay;
uniform float uDawn;
uniform float uFade;
varying float vElev;
varying float vVis;

void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c);
  if (d > 0.25) discard;
  float e = pow(clamp(vElev, 0.0, 1.0), 0.55);
  vec3 col = mix(mix(uLowNight, uHighNight, e), mix(uLowDay, uHighDay, e), uDawn);
  float a = mix(0.42 + 0.58 * e, 0.5 + 0.5 * e, uDawn) * smoothstep(0.25, 0.1, d) * uFade * vVis;
  gl_FragColor = vec4(col, a);
}
`,f=`attribute float aSide;
uniform float uGap;
uniform vec2 uGapDir;

void main() {
  vec3 p = position;
  p.xz += uGapDir * aSide * uGap;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`,p=`uniform vec3 uColor;
uniform float uAlpha;

void main() {
  gl_FragColor = vec4(uColor, uAlpha);
}
`,m=`// 光の線（稜線・川・埼玉からの弧・埼玉の灯）。点を密に並べて線にする。
attribute float aT;
attribute float aSide;
uniform float uGap;
uniform vec2 uGapDir;
uniform float uSize;
uniform float uScale;
varying float vT;

void main() {
  vec3 p = position;
  p.xz += uGapDir * aSide * uGap;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * uScale / -mv.z, 2.0, max(9.0 * uScale, uSize * uScale / 22.0));
  vT = aT;
}
`,ee=`uniform vec3 uColor;
uniform float uAlpha;
uniform float uBase;    // まだ灯っていない部分の明るさ（予告線）
uniform float uReveal;  // ここまで灯っている（0..1）
uniform float uHead;    // 先頭の強調
varying float vT;

void main() {
  vec2 c = (gl_PointCoord - 0.5) * 2.0;
  float d = dot(c, c);
  if (d > 1.0) discard;
  float g = exp(-d * 3.5);
  float lit = 1.0 - smoothstep(uReveal - 0.03, uReveal, vT);
  float head = exp(-pow((uReveal - vT) / 0.045, 2.0)) * uHead * lit;
  gl_FragColor = vec4(uColor, g * uAlpha * min(1.0, uBase + (1.0 - uBase) * lit * 0.85 + head));
}
`,te=.13,h=e=>Math.max(0,Math.min(1,e)),g=(e,t,n)=>{let r=h((n-e)/(t-e));return r*r*(3-2*r)},_=(e,t,n)=>e+(t-e)*n,v=[{pos:[.35,8.3,10.8],at:[.1,0,-.4]},{pos:[.9,4.6,5.4],at:[.1,0,-.1]},{pos:[-4.6,2.6,3.2],at:[.3,0,-.2]},{pos:[2.1,7.6,8.8],at:[.1,0,-.45]},{pos:[.2,15.5,6.5],at:[.1,0,-.4]},{pos:[5.2,19,15],at:[4.6,0,.6],tall:{pos:[7.95,19,14.5],at:[3.5,0,.8]}},{pos:[5.2,21,16],at:[4.6,0,.6],tall:{pos:[8.2,21,15.5],at:[3.5,0,.8]}}],ne=[1.85,1.6,1.6,1.95,1.8,1.6,1.6],re=[.62,1.15,.9,.68,.57,1.2,1.2];function ie(e){return{gap:g(.09,.19,e)*(1-g(.38,.46,e)),ridgeBase:.3*g(.1,.16,e),ridgeReveal:_(-.05,1.06,h((e-.41)/.11)),riverAlpha:g(.22,.26,e)*(1-.65*g(.42,.5,e)),riverReveal:_(-.05,1.06,h((e-.24)/.13)),dawn:g(.58,.64,e),surround:g(.72,.8,e),light:g(.74,.79,e),arcReveal:_(-.05,1.06,h((e-.76)/.08)),fade:1-.88*g(.92,1,e)}}function y(e){try{return e.getContext(`webgl2`,{alpha:!0,antialias:!0,depth:!1,stencil:!1,powerPreference:`high-performance`})}catch{return null}}function b(y,b){let{canvas:x}=b,S=b.built,C=typeof requestAnimationFrame==`function`?requestAnimationFrame.bind(globalThis):e=>setTimeout(()=>e(performance.now()),16),w=new s({canvas:x,context:y,alpha:!0,antialias:!0,depth:!1,stencil:!1});w.setClearColor(0,0);let ae=new e,T=new n(34,1,.1,200),E={uGap:{value:0},uGapDir:{value:S.gapDir}},D={uScale:{value:1}},O=(e,t,n,r)=>e.setAttribute(t,new a(n,r)),k=S.geo.points,A=new o;O(A,`position`,k.pos,3),O(A,`aElev`,k.elev,1),O(A,`aSide`,k.side,1),O(A,`aRand`,k.rand,1);let j=new c({vertexShader:u,fragmentShader:d,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...E,...D,uIntro:{value:1},uSize:{value:19},uDawn:{value:0},uFade:{value:1},uLowNight:{value:new r(`#3f7fc0`)},uHighNight:{value:new r(`#f4f7f6`)},uLowDay:{value:new r(`#2f6da8`)},uHighDay:{value:new r(`#12284c`)}}}),M=new l(A,j);M.frustumCulled=!1;let N=e=>{let t=new o;O(t,`position`,e.pos,3),O(t,`aSide`,e.side,1);let n=new c({vertexShader:f,fragmentShader:p,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...E,uColor:{value:new r},uAlpha:{value:1}}}),a=new i(t,n);return a.frustumCulled=!1,a},oe=N(S.geo.coast),se=N(S.geo.surround),P=(e,t)=>{let n=new o;O(n,`position`,e.pos,3),O(n,`aT`,e.t,1),O(n,`aSide`,e.side,1);let i=new c({vertexShader:m,fragmentShader:ee,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{...E,...D,uSize:{value:t},uColor:{value:new r},uAlpha:{value:0},uBase:{value:0},uReveal:{value:0},uHead:{value:0}}}),a=new l(n,i);return a.frustumCulled=!1,a},F=P(S.geo.rivers,34),ce=P(S.geo.ridge,58),le=P(S.geo.arc,60),ue=P(S.geo.light,420);ae.add(se,oe,M,F,ce,le,ue);let I={coastNight:new r(`#f4f7f6`),coastDay:new r(`#12284c`),surNight:new r(`#7d93b8`),surDay:new r(`#12284c`),riverNight:new r(`#9fd4ff`),riverDay:new r(`#2f6da8`),akatsuki:new r(`#e9a23b`),akatsukiNight:new r(`#ffbe55`)},L=b.view,R=1,z=1,B=b.p,V=b.skipIntro||B>.08?1:0,H=!1,U=!1,de=0,W=!1,G=!0,K=3,q=()=>{},J=new t,et=new t,Y=new t,tt=new t;function nt(){let e=ie(B),t=1-e.dawn,n=j.uniforms;E.uGap.value=e.gap*te,n.uIntro.value=V,n.uDawn.value=e.dawn,n.uFade.value=e.fade;let r=oe.material.uniforms,i=se.material.uniforms;r.uColor.value.copy(I.coastNight).lerp(I.coastDay,e.dawn),r.uAlpha.value=_(.5,.55,e.dawn)*e.fade*V,i.uColor.value.copy(I.surNight).lerp(I.surDay,e.dawn),i.uAlpha.value=(_(.3,.2,e.dawn)+.25*e.surround)*e.fade*V;let a=t>.5?2:1,o=(e,t,n,r,i,o)=>{let s=e.material,c=s.uniforms;c.uColor.value.copy(t),c.uAlpha.value=n,c.uBase.value=r,c.uReveal.value=i,c.uHead.value=o,s.blending!==a&&(s.blending=a,s.needsUpdate=!0),e.visible=n>.001},s=I.akatsukiNight.clone().lerp(I.akatsuki,e.dawn);o(F,I.riverNight.clone().lerp(I.riverDay,e.dawn),e.riverAlpha*e.fade*V,0,e.riverReveal,+(e.riverReveal<1)),o(ce,s,+(e.ridgeBase>0||e.ridgeReveal>0)*V*(.35+.65*e.fade),e.ridgeBase,e.ridgeReveal,e.ridgeReveal<1?.8:0),o(le,s,e.light*e.fade,0,e.arcReveal,e.arcReveal<1?.7:0),o(ue,s,e.light*e.fade,0,1,0);let c=h(B)*(v.length-1),l=Math.min(v.length-2,Math.floor(c)),u=g(0,1,c-l),d=L.tall,f=R/z,p=d&&v[l].tall||v[l],m=d&&v[l+1].tall||v[l+1];J.fromArray(p.pos),et.fromArray(m.pos),Y.fromArray(p.at),tt.fromArray(m.at),Y.lerp(tt,u),J.lerp(et,u);let ee=d?Math.max(_(ne[l],ne[l+1],u),_(re[l],re[l+1],u)/f):Math.max(1,Math.min(1.5,1.45/f));J.sub(Y).multiplyScalar(ee).add(Y),T.position.copy(J),T.lookAt(Y),d?T.setViewOffset(R,z,0,z*.18,R,z):T.setViewOffset(R,z,-R*.17,0,R,z)}let X=null,Z=null,rt=new Promise(e=>{Z=e}),it=()=>{if(!X)return!1;if(y.clientWaitSync(X,0,0)===y.TIMEOUT_EXPIRED)return!0;if(y.deleteSync(X),X=null,Z){let e=Z;Z=null,C(()=>C(()=>e()))}return!1};function at(){nt(),w.render(ae,T),X=y.fenceSync(y.SYNC_GPU_COMMANDS_COMPLETE,0),y.flush()}function ot(e){if(H=!1,!(U||W||!G)){if(it())return Q();V<1&&(de||=e,V=h((e-de)/2e3),K=Math.max(K,1)),K<=0||(K--,at(),Q())}}function Q(){!H&&!U&&G&&(H=!0,C(ot))}function $(){K=3,Q()}function st(e){L=e,R=Math.max(1,Math.round(e.w)),z=Math.max(1,Math.round(e.h)),w.setPixelRatio(e.dpr),w.setSize(R,z,!1),T.aspect=R/z,T.updateProjectionMatrix(),D.uScale.value=e.dpr*(z/900)*(e.tall?1.25:1),$()}return x.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),W=!0,q(!0)}),x.addEventListener(`webglcontextrestored`,()=>{W=!1,q(!1),$()}),st(L),at(),Q(),{setProgress(e){e!==B&&(B=e,$())},resize:st,setVisible(e){G=e,e&&$()},onLost(e){q=e},ready:rt,dispose(){U=!0,w.dispose()}}}export{b as createScene,y as getGL};