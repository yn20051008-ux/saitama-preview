import{A as e,C as t,D as n,E as r,O as i,T as a,b as o,g as s,h as c,i as l,k as u,n as d,p as f,r as p,s as m,u as h,v as g}from"./three.module.D7MYMk6u.js";import{c as _,d as ee,f as v,i as te,l as y,n as b,o as x,s as ne,u as re}from"./core.CZytsLCp.js";var S=b+`
uniform vec3 uCam, uSun; uniform float uTime, uDawn, uD, uSeedX, uHead, uFront, uYS; uniform sampler2D uStitch; uniform vec4 uTouch[6];
const vec3 COLD = vec3(0.74, 0.88, 1.0); const vec3 AKA = vec3(1.0, 0.55, 0.22);
float bxOf(float x){ return clamp((x - uBX.x) / (uBX.y - uBX.x), 0.0, 1.0); }
float inB(float x){ return smoothstep(uBX.x - 0.01, uBX.x + 0.02, x) * smoothstep(uBX.y + 0.01, uBX.y - 0.02, x); }
// 立ち上がり：南端から北端へ波のように（行き過ぎてから落ち着く）
float riseOf(vec2 xz){ float r = max(0.0, (uFront - (4.6 - xz.y)) / 1.5); return r <= 0.0 ? 0.0 : 1.0 - cos(r * 6.5) * exp(-r * 4.2); }
float rippleOf(vec2 xz){ float w = 0.0; for (int i = 0; i < 6; i++) { float age = uTime - uTouch[i].w; if (uTouch[i].z > 0.5 && age < 4.0) { float d = length(xz - uTouch[i].xy); w += sin(d * 42.0 - age * 9.0) * exp(-d * 4.5) * exp(-age * 1.1) * smoothstep(0.0, 0.15, age * 3.0 - d); } } return w; }
vec3 seaB(vec2 xz){ vec2 d = xz - uCam.xz; float far = 1.0 - exp(-length(d) * 0.09); float az = max(dot(normalize(d + 1e-5), normalize(uSun.xz)), 0.0);
  vec3 night = mix(vec3(0.0015, 0.003, 0.010), vec3(0.008, 0.016, 0.045), far);
  vec3 dawn = mix(mix(vec3(0.022, 0.036, 0.110), vec3(0.20, 0.10, 0.12), az * az * 0.7), mix(vec3(0.16, 0.15, 0.30), vec3(1.05, 0.50, 0.22), pow(az, 1.5)), far * far);
  return mix(night, dawn, uDawn); }
vec3 skyB(vec3 rd){
  float y = rd.y; vec3 night = mix(vec3(0.012, 0.022, 0.060), vec3(0.002, 0.004, 0.014), smoothstep(-0.1, 0.7, y));
  float az = max(dot(normalize(rd.xz + 1e-5), normalize(uSun.xz)), 0.0);
  vec3 hz = mix(vec3(0.26, 0.24, 0.40), vec3(1.5, 0.62, 0.26), pow(az, 2.0));
  vec3 dawn = mix(hz, vec3(0.05, 0.09, 0.26), smoothstep(-0.05, 0.6, abs(y)));
  dawn += vec3(1.8, 0.9, 0.4) * pow(max(dot(rd, uSun), 0.0), 30.0) * 0.8 + vec3(2.5, 1.5, 0.8) * pow(max(dot(rd, uSun), 0.0), 1200.0) * 8.0;
  return mix(night, dawn, uDawn);
}`,ie=S+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP; out float vRise; out float vRip;
void main(){ float r = riseOf(aXZ); vRise = r; vRip = rippleOf(aXZ); float h = hOf(aXZ) * uYS; vP = vec3(aXZ.x, h * r + vRip * 0.022 * (0.4 + step(0.0001, h)), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,ae=S+`in vec3 vP; in float vRise; in float vRip; out vec4 o;
float lineOf(float f, float wpx){ float fw = fwidth(f); float l = 1.0 - smoothstep(fw * (wpx - 1.0) * 0.5, fw * (wpx + 1.0) * 0.5, abs(fract(f - 0.5) - 0.5)); return mix(l, 0.16 * wpx, smoothstep(0.22, 0.6, fw)); }
void main(){
  vec2 xz = vP.xz; vec3 raw = rawH(xz); float m = raw.x, pen = smoothstep(0.3, 0.7, raw.y);
  float dist = length(uCam - vP);
  float edge = 1.0 - smoothstep(3.0, 4.5, length((xz - vec2(0.0, -0.3)) * vec2(1.2, 0.84)));
  float dz = xz.y - borderZ(xz.x), ib = inB(xz.x) * pen, st = texture(uStitch, vec2(bxOf(xz.x), 0.5)).r;
  // 光の波：線から南北へ同じ速さで広がり、等高線を1本ずつ灯す
  float li = floor(m / 100.0), jit = hash21(vec2(li * 7.3, floor(xz.x * 5.0 + li * 0.37)));
  float arrive = uD * 7.4 - length(vec2((xz.x - uSeedX) * 0.75, dz)) - jit * 0.45;
  float lit = smoothstep(0.0, 0.04, arrive) * step(0.0005, uD), flash = lit * exp(-max(arrive, 0.0) * 2.6);
  // 線の切れ目
  float closed = max(smoothstep(0.35, 0.8, st), smoothstep(0.02, 0.22, uD)), cutOn = smoothstep(uHead + 0.01, uHead - 0.01, xz.x) * step(uBX.x - 0.5, uHead);
  float gapW = 0.05 * (1.0 - closed) * cutOn * ib, ad = abs(dz);
  float inGap = gapW > 0.0005 ? 1.0 - smoothstep(gapW * 0.85, gapW, ad) : 0.0;
  float endGlow = gapW > 0.0005 ? smoothstep(gapW * 2.6, gapW, ad) * (1.0 - inGap) : 0.0;
  vec3 col;
  float nearK = clamp(dist / 5.0, 0.25, 1.0);
  float touch = 0.0; for (int i = 0; i < 6; i++) { vec2 d = xz - uTouch[i].xy; touch += uTouch[i].z * exp(-dot(d, d) / 0.05) * exp(-(uTime - uTouch[i].w) * 0.8); } touch *= nearK;
  if (m > 0.0) {
    float l1 = lineOf(m / 100.0, 1.25), l5 = lineOf(m / 500.0, 2.0);
    vec3 ec = mix(vec3(0.04, 0.20, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.0, 900.0, m)); ec = mix(ec, vec3(0.86, 0.96, 1.0), smoothstep(700.0, 2000.0, m));
    float pulse = 0.62 + 0.38 * sin(li * 1.7 + uTime * 1.6 + xz.x * 2.0 + xz.y * 1.3);
    float sweep = exp(-abs(fract(m / 2400.0 - uTime * 0.11) - 0.5) * 16.0);
    float scan = exp(-abs(fract((xz.y + 5.0) / 3.3 + uTime * 0.07) - 0.5) * 40.0);
    vec3 warm = mix(vec3(1.0, 0.46, 0.14), vec3(1.0, 0.90, 0.70), smoothstep(100.0, 1700.0, m));
    vec3 lc = mix(ec * (pulse + sweep * 1.6 + scan * 1.2), warm * (0.55 + 0.3 * pulse + 0.9 * sweep + 0.6 * scan), lit) + vec3(1.0, 0.80, 0.55) * flash * 3.5;
    float L = l1 * 0.75 + l5 * 1.3;
    float frontGlow = exp(-pow((vRise - 0.5) * 3.0, 2.0)) * step(0.001, vRise) * (1.0 - smoothstep(0.9, 1.0, vRise));
    col = mix(vec3(0.003, 0.006, 0.016), vec3(0.030, 0.030, 0.060), uDawn) + lc * L * (1.0 - inGap) * smoothstep(0.0, 0.25, vRise) * mix(0.22, 1.0, pen);
    col += COLD * L * frontGlow * 2.5;
    col += COLD * (L + 0.1) * endGlow * 2.2;                    // 切り口が光る
    col += (ec + vec3(0.3)) * L * touch * 0.5 * (1.0 - 0.7 * lit) + mix(COLD, vec3(1.0, 0.8, 0.5), lit) * L * max(vRip, 0.0) * 0.7 * nearK;
    // 縫い目：またいだ所の線がつながり、暁色の糸がかかる
    float thread = (1.0 - smoothstep(0.045, 0.055, ad)) * smoothstep(0.30, 0.5, abs(fract(xz.x * 70.0 + sign(dz) * 0.25) - 0.5) * 2.0 * (0.4 + 0.6 * ad / 0.05));
    col += AKA * 1.5 * nearK * smoothstep(0.35, 0.8, st) * ib * (thread + exp(-ad * ad / 0.00002)) * (1.0 - smoothstep(0.1, 0.4, uD));
  } else {
    float lb = lineOf(m / 250.0, 1.1), coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.8, abs(m));
    vec3 sea = seaB(xz);
    col = sea + mix(vec3(0.02, 0.07, 0.22), vec3(0.5, 0.3, 0.2), uDawn * 0.6) * lb * (0.5 + 0.4 * sin(m * 0.004 + uTime * 0.8));
    col += mix(vec3(0.25, 0.7, 1.0), vec3(1.0, 0.7, 0.4), lit) * coast * 0.9 * smoothstep(0.0, 0.3, vRise);
    col += vec3(0.1, 0.3, 0.6) * lb * touch + vec3(0.2, 0.5, 0.9) * lb * max(vRip, 0.0) * 1.5;
  }
  // 地面を走る冷たい光の筋（西から東へ走って地形を断つ）。波が出ると暁色に変わり、ほどける
  float alive = 1.0 - smoothstep(0.08, 0.32, uD);
  float core = exp(-ad * ad / 0.000022), halo = exp(-ad / 0.022);
  float run = 0.75 + 0.25 * sin(xz.x * 46.0 - uTime * 7.0);
  vec3 sc = mix(COLD, AKA * 1.3, clamp(max(smoothstep(0.35, 0.8, st), uD * 6.0), 0.0, 1.0));
  col += sc * (core * 2.2 * run + halo * 0.16) * ib * cutOn * alive * mix(0.5, 1.0, nearK);
  float head = exp(-pow((xz.x - uHead) / 0.05, 2.0)) * exp(-ad / 0.08) * step(uBX.x - 0.4, uHead) * step(uHead, uBX.y + 0.3);
  col += COLD * head * 9.0;
  // 波の縁
  col += vec3(1.0, 0.8, 0.55) * exp(-abs(arrive + jit * 0.45) * 9.0) * step(0.0005, uD) * 0.5 * (m > 0.0 ? 1.0 : 0.25);
  
  o = vec4(col * edge, edge);
}`,oe=S+`in vec2 vUv; out vec4 o; uniform vec3 uRight, uUp, uFwd; uniform vec2 uTanAsp;
void main(){ vec2 nd = vUv * 2.0 - 1.0; vec3 rd = normalize(uFwd + uRight * nd.x * uTanAsp.x * uTanAsp.y + uUp * nd.y * uTanAsp.x);
  vec3 c = skyB(rd); vec3 s = vec3(0.0);
  for (int k = 0; k < 2; k++) { float scl = k == 0 ? 160.0 : 380.0; vec3 g = rd * scl, id = floor(g), h = hash33(id), f = fract(g) - 0.5 - (h - 0.5) * 0.7; s += vec3(0.8, 0.88, 1.0) * smoothstep(0.09, 0.0, length(f)) * step(k == 0 ? 0.8 : 0.9, h.z) * (0.6 + 0.4 * sin(uTime * (2.0 + h.x * 5.0) + h.y * 40.0)) * (k == 0 ? 2.2 : 0.9); }
  c += s * (1.0 - uDawn * 0.9);
  // 海の面（地形の外側まで続く）：水平線の下は、空の色を暗く映す
  if (rd.y < 0.0) { float t = -uCam.y / min(rd.y, -1e-4); c = mix(c, seaB(uCam.xz + rd.xz * min(t, 400.0)), smoothstep(0.0, -0.012, rd.y)); }
  o = vec4(c, 1.0); }`,se=S+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; out vec4 vC;
void main(){
  vec2 xz = vec2(mix(-2.6, 2.6, aSeed.x), mix(-5.0, 4.4, aSeed.y)); vec3 raw = rawH(xz); float m = raw.x;
  float dz = xz.y - borderZ(xz.x); float arrive = uD * 7.4 - length(vec2((xz.x - uSeedX) * 0.75, dz)) - aSeed.z * 0.3;
  float age = max(arrive, 0.0) * 0.55 + 0.0; float cyc = fract(aSeed.w + uTime * 0.05 * (0.5 + aSeed.z));
  float born = step(0.0, arrive) * step(0.0005, uD) * step(0.5, m) * step(0.5, raw.y);
  float up = age * (0.25 + 0.5 * aSeed.w) + cyc * 0.25 * smoothstep(0.3, 1.2, age);
  vec3 p = vec3(xz.x + sin(uTime * 0.7 + aSeed.w * 40.0) * 0.02 * up, max(m, 0.0) * HS * uYS + up, xz.y + cos(uTime * 0.6 + aSeed.z * 40.0) * 0.02 * up);
  gl_Position = uVP * vec4(p, 1.0); float d = length(p - uCam);
  float fade = born * smoothstep(1.6, 0.2, up) * smoothstep(0.0, 0.02, up);
  gl_PointSize = clamp((1.5 + 3.5 * aSeed.z) * uRes.y / 900.0 / max(d, 0.1) * 1.6, 1.2, 16.0);
  vC = vec4(mix(vec3(1.0, 0.6, 0.25), vec3(1.0, 0.92, 0.75), aSeed.w) * 2.2, fade);
  if (fade < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,ce=S+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform sampler2D uPath; uniform float uSWall, uGate; out vec4 vC;
void main(){
  float dir = aSeed.w < 0.5 ? 1.0 : -1.0; float s = fract(aSeed.x + dir * uTime * (0.02 + aSeed.z * 0.03));
  float sClosed = aSeed.w < 0.5 ? s * uSWall : uSWall + (1.0 - s) * (1.0 - uSWall); float sv = mix(sClosed, s, uGate);
  float near = 1.0 - smoothstep(0.0, 0.03, abs(sv - uSWall));
  vec2 xz = texture(uPath, vec2(sv, 0.5)).xy; vec2 t2 = texture(uPath, vec2(sv + 0.004, 0.5)).xy - xz; vec2 nr = normalize(vec2(-t2.y, t2.x) + 1e-6);
  xz += nr * (aSeed.y - 0.5) * (0.012 + 0.05 * near * (1.0 - uGate));
  vec3 p = vec3(xz.x, hOf(xz) * uYS * riseOf(xz) + 0.006, xz.y);
  gl_Position = uVP * vec4(p, 1.0); float d = length(p - uCam);
  gl_PointSize = clamp((1.5 + 2.5 * aSeed.z) * uRes.y / 900.0 / max(d, 0.1) * 1.5, 1.5, 9.0);
  vC = vec4(mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.78, 0.45), aSeed.z) * (0.55 + 1.2 * near * (1.0 - uGate) + 0.5 * uGate), smoothstep(0.1, 0.6, riseOf(xz)));
}`,le=`precision highp float; in vec4 vC; out vec4 o; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); o = vec4(vC.rgb * a * a * vC.a, 1.0); }`;function ue(b){let{renderer:S,terrain:ue,mobile:C}=b,w=new g(38,1,.05,80),et=new c,T=new Uint8Array(256),E=new m(T,256,1,t,n);E.minFilter=E.magFilter=f,E.wrapS=E.wrapT=l,E.needsUpdate=!0;let D=re.border,O=ee(re.ridge),k=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=O.at(t/1e3),i=Math.abs(r-x(n));i<e&&(e=i,k=t/1e3)}}let tt=O.at(k)[0],A={uH:{value:ue.tex},uBorder:{value:b.border},uBX:{value:new i(D.x0,D.x1)},uStitch:{value:E},uCam:{value:new u},uSun:{value:new u(.9,.12,-.4).normalize()},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:(D.x0+D.x1)/2},uHead:{value:-9},uFront:{value:0},uYS:{value:2.1},uTouch:{value:Array.from({length:6},()=>new e(0,0,0,-99))},uVP:{value:et},uRes:{value:new i(1,1)}},j=C?620:1240,M=C?720:1440,N=new Float32Array(j*M*2),P=new Uint32Array((j-1)*(M-1)*6),F=0;for(let e=0;e<M;e++)for(let t=0;t<j;t++)N[F++]=y(-3.7430000000000003,3.7430000000000003,t/(j-1)),N[F++]=y(-5.5,5.5,e/(M-1));F=0;for(let e=0;e<M-1;e++)for(let t=0;t<j-1;t++){let n=e*j+t;P[F++]=n,P[F++]=n+j,P[F++]=n+1,P[F++]=n+1,P[F++]=n+j,P[F++]=n+j+1}let I=new p;I.setAttribute(`aXZ`,new d(N,2)),I.setIndex(new d(P,1));let L=new s(I,new r({glslVersion:h,vertexShader:ie,fragmentShader:ae,uniforms:A,transparent:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}));L.frustumCulled=!1;let nt=new a;nt.add(L);let rt=new te(oe,{...A,uRight:{value:new u},uUp:{value:new u},uFwd:{value:new u},uTanAsp:{value:new i}}),it=e=>{let t=new Float32Array(e*4),n=24681357;for(let e=0;e<t.length;e++)n=n*1664525+0x3c6ef35f>>>0,t[e]=n/4294967296;let r=new p;return r.setAttribute(`aSeed`,new d(t,4)),r.setDrawRange(0,e),r},R={uPath:{value:O.tex},uSWall:{value:k},uGate:{value:0}},at=(e,t,n={})=>{let i=new o(it(e),new r({glslVersion:h,vertexShader:t,fragmentShader:le,uniforms:{...A,...n},blending:2,depthTest:!0,depthWrite:!1,transparent:!0}));return i.frustumCulled=!1,i},ot=new a;ot.add(at(C?6e4:2e5,se),at(C?6e3:16e3,ce,R));let z=_(2,2,!0),B=new u,V=new u,H=new u,U=new u,W=new u,G=new u,K=new i,q=new i,J=-1,Y=0,X=0,Z=!1,Q=0,st=-9,ct=0,lt=(D.x0+D.x1)/2,ut=0,$=b.still||scrollY>40||new URLSearchParams(location.search).has(`p`),dt=new u(-.18,.05,x(-.18));function en(e,t){let n=Math.min(e,t)-.035,r=Math.max(e,t)+.035;for(let e=0;e<256;e++){let t=D.x0+(D.x1-D.x0)*e/255,i=Math.round(255*v(.03,0,Math.max(n-t,t-r,0)));i>T[e]&&(ct+=i-T[e],T[e]=i)}E.needsUpdate=!0}return{resize(e,t){z.dispose(),z=_(e,t,!0),A.uRes.value.set(e,t)},render(e,t){J<0&&(J=e.t);let n=$?99:e.t-J,r=e.p,i=1-(1-ne(n/3))**3,a=v(.34,.56,r),o=v(.46,.66,r),s=v(.02,.34,r),c=v(.44,.68,r);ut+=e.dt*(.035+.05*s*(1-c));let l=Math.max(1,.62/e.aspect),u=y(-2.2,e.portrait?-.1:-.62,i)+ut+s*2.4+c*.9+(e.pointer.has?e.pointer.x*.12:0),d=y(y(y(.16,.62,i),.52,s),.27,c),f=y(y(y(14,8.6,i)*l,1.55*Math.min(l,1.5),s**.8),8.5*l,c*c*(3-2*c));V.set(0,.1,-.35).lerp(dt,s*(1-c)),B.set(V.x+Math.sin(u)*Math.cos(d)*f,V.y+Math.sin(d)*f,V.z+Math.cos(u)*Math.cos(d)*f),Y+=((e.pointer.has?e.pointer.x:0)*.04-Y)*Math.min(1,e.dt*3),X+=((e.pointer.has?e.pointer.y:0)*.03-X)*Math.min(1,e.dt*3),w.fov=e.portrait?46:38,w.aspect=e.aspect,w.position.copy(B),w.up.set(0,1,0),w.lookAt(V),w.rotateY(-Y),w.rotateX(X),w.updateProjectionMatrix(),w.updateMatrixWorld(),et.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);let p=w.matrixWorld.elements;U.set(p[0],p[1],p[2]),W.set(p[4],p[5],p[6]),G.set(-p[8],-p[9],-p[10]);let m=Math.tan(w.fov*Math.PI/360);if(e.pointer.has&&e.pointer.moved){H.copy(G).addScaledVector(U,e.pointer.x*m*e.aspect).addScaledVector(W,e.pointer.y*m).normalize();let t=H.y<-.001?(.04-B.y)/H.y:-1;if(t>0&&t<60){if(q.set(B.x+H.x*t,B.z+H.z*t),e.t-st>.11&&(Q=(Q+1)%6,st=e.t,A.uTouch.value[Q].set(q.x,q.y,1,e.t)),Z&&a<.3&&n>3){let e=K.y-x(K.x),t=q.y-x(q.x);(e*t<=0||Math.abs(t)<.02)&&Math.max(q.x,K.x)>D.x0-.03&&Math.min(q.x,K.x)<D.x1+.03&&K.distanceTo(q)<1.5&&en(K.x,q.x)}K.copy(q),Z=!0}else Z=!1}if(ct>300&&a<.01){let e=0,t=0;for(let n=0;n<256;n++)e+=T[n]*n,t+=T[n];lt=D.x0+e/Math.max(1,t)/255*(D.x1-D.x0)}let h=Math.round((tt-D.x0)/(D.x1-D.x0)*255);R.uGate.value+=(Math.max(v(.1,.5,a),T[Math.max(0,Math.min(255,h))]/255*.9)-R.uGate.value)*Math.min(1,e.dt*1.5),A.uCam.value.copy(B),A.uTime.value=e.t,A.uDawn.value=o,A.uD.value=a,A.uSeedX.value=lt,A.uFront.value=$?99:y(.3,12.5,ne(n/2)),A.uHead.value=$?9:y(D.x0-.5,D.x1+.6,v(2.35,3.05,n))+(n<2.35?-9:0),A.uSun.value.set(.9,.1+.15*o,-.42).normalize();let g=rt.mat.uniforms;g.uRight.value.copy(U),g.uUp.value.copy(W),g.uFwd.value.copy(G),g.uTanAsp.value.set(m,e.aspect),rt.render(S,z),S.clearDepth(),S.render(nt,w),S.render(ot,w),de.mat.uniforms.tSrc.value=z.texture,de.render(S,t);let _=n>2.35&&n<3.6?Math.exp(-(n-3)*(n-3)*8):0;b.post.bloom=.9+.5*_+.2*Math.sin(Math.PI*a),b.post.exposure=y(1.15,.95,o)*v(-.1,.25,n+ +!!$),b.post.blur=.05*(1-i)+.03*_,b.post.aberration=.002+.004*_}}}var de=new te(`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; void main(){ o = vec4(texture(tSrc, vUv).rgb, 1.0); }`,{tSrc:{value:null}});export{ue as createB};