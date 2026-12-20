import{B as e,E as t,F as n,I as r,L as i,M as a,O as o,P as s,R as c,S as l,b as u,d,f,g as p,i as m,j as h,k as ee,l as te,n as g,s as _,u as v,v as y,w as b,x as ne,y as x,z as S}from"./core.FXAVlopo.js";var C=g+`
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
}`,re=C+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP; out float vRise; out float vRip;
void main(){ float r = riseOf(aXZ); vRise = r; vRip = rippleOf(aXZ); float h = hOf(aXZ) * uYS; vP = vec3(aXZ.x, h * r + vRip * 0.022 * (0.4 + step(0.0001, h)), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,ie=C+`in vec3 vP; in float vRise; in float vRip; out vec4 o;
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
}`,ae=C+`in vec2 vUv; out vec4 o; uniform vec3 uRight, uUp, uFwd; uniform vec2 uTanAsp;
void main(){ vec2 nd = vUv * 2.0 - 1.0; vec3 rd = normalize(uFwd + uRight * nd.x * uTanAsp.x * uTanAsp.y + uUp * nd.y * uTanAsp.x);
  vec3 c = skyB(rd); vec3 s = vec3(0.0);
  for (int k = 0; k < 2; k++) { float scl = k == 0 ? 160.0 : 380.0; vec3 g = rd * scl, id = floor(g), h = hash33(id), f = fract(g) - 0.5 - (h - 0.5) * 0.7; s += vec3(0.8, 0.88, 1.0) * smoothstep(0.09, 0.0, length(f)) * step(k == 0 ? 0.8 : 0.9, h.z) * (0.6 + 0.4 * sin(uTime * (2.0 + h.x * 5.0) + h.y * 40.0)) * (k == 0 ? 2.2 : 0.9); }
  c += s * (1.0 - uDawn * 0.9);
  // 海の面（地形の外側まで続く）：水平線の下は、空の色を暗く映す
  if (rd.y < 0.0) { float t = -uCam.y / min(rd.y, -1e-4); c = mix(c, seaB(uCam.xz + rd.xz * min(t, 400.0)), smoothstep(0.0, -0.012, rd.y)); }
  o = vec4(c, 1.0); }`,oe=C+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; out vec4 vC;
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
}`,se=C+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform sampler2D uPath; uniform float uSWall, uGate; out vec4 vC;
void main(){
  float dir = aSeed.w < 0.5 ? 1.0 : -1.0; float s = fract(aSeed.x + dir * uTime * (0.02 + aSeed.z * 0.03));
  float sClosed = aSeed.w < 0.5 ? s * uSWall : uSWall + (1.0 - s) * (1.0 - uSWall); float sv = mix(sClosed, s, uGate);
  float near = 1.0 - smoothstep(0.0, 0.03, abs(sv - uSWall));
  vec2 xz = hl(texture(uPath, vec2(sv, 0.5))); vec2 t2 = hl(texture(uPath, vec2(sv + 0.004, 0.5))) - xz; vec2 nr = normalize(vec2(-t2.y, t2.x) + 1e-6);
  xz += nr * (aSeed.y - 0.5) * (0.012 + 0.05 * near * (1.0 - uGate));
  vec3 p = vec3(xz.x, hOf(xz) * uYS * riseOf(xz) + 0.006, xz.y);
  gl_Position = uVP * vec4(p, 1.0); float d = length(p - uCam);
  gl_PointSize = clamp((1.5 + 2.5 * aSeed.z) * uRes.y / 900.0 / max(d, 0.1) * 1.5, 1.5, 9.0);
  vC = vec4(mix(vec3(1.0, 0.5, 0.16), vec3(1.0, 0.78, 0.45), aSeed.z) * (0.55 + 1.2 * near * (1.0 - uGate) + 0.5 * uGate), smoothstep(0.1, 0.6, riseOf(xz)));
}`,ce=`precision highp float; in vec4 vC; out vec4 o; void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); o = vec4(vC.rgb * a * a * vC.a, 1.0); }`;function le(g){let{renderer:C,terrain:le,mobile:w}=g,T=new h(38,1,.05,80),de=new o,E=new Uint8Array(256),D=new l(E,256,1,s,i);D.minFilter=D.magFilter=t,D.wrapS=D.wrapT=ne,D.needsUpdate=!0;let O=f.border,k=p(f.ridge),A=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=k.at(t/1e3),i=Math.abs(r-_(n));i<e&&(e=i,A=t/1e3)}}let et=k.at(A)[0],j={uH:{value:le.tex},uBorder:{value:g.border},uBX:{value:new c(O.x0,O.x1)},uStitch:{value:D},uCam:{value:new S},uSun:{value:new S(.9,.12,-.4).normalize()},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:(O.x0+O.x1)/2},uHead:{value:-9},uFront:{value:0},uYS:{value:2.1},uTouch:{value:Array.from({length:6},()=>new e(0,0,0,-99))},uVP:{value:de},uRes:{value:new c(1,1)}},M=w?620:1240,N=w?720:1440,P=new Float32Array(M*N*2),F=new Uint32Array((M-1)*(N-1)*6),I=0;for(let e=0;e<N;e++)for(let t=0;t<M;t++)P[I++]=d(-3.7430000000000003,3.7430000000000003,t/(M-1)),P[I++]=d(-5.5,5.5,e/(N-1));I=0;for(let e=0;e<N-1;e++)for(let t=0;t<M-1;t++){let n=e*M+t;F[I++]=n,F[I++]=n+M,F[I++]=n+1,F[I++]=n+1,F[I++]=n+M,F[I++]=n+M+1}let L=new u;L.setAttribute(`aXZ`,new x(P,2)),L.setIndex(new x(F,1));let tt=new ee(L,new r({glslVersion:b,vertexShader:re,fragmentShader:ie,uniforms:j,transparent:!0,blending:5,blendSrc:201,blendDst:205,blendSrcAlpha:201,blendDstAlpha:205}));tt.frustumCulled=!1;let nt=new n;nt.add(tt);let rt=new m(ae,{...j,uRight:{value:new S},uUp:{value:new S},uFwd:{value:new S},uTanAsp:{value:new c}}),it=e=>{let t=new Float32Array(e*4),n=24681357;for(let e=0;e<t.length;e++)n=n*1664525+0x3c6ef35f>>>0,t[e]=n/4294967296;let r=new u;return r.setAttribute(`aSeed`,new x(t,4)),r.setDrawRange(0,e),r},R={uPath:{value:k.tex},uSWall:{value:A},uGate:{value:0}},at=(e,t,n={})=>{let i=new a(it(e),new r({glslVersion:b,vertexShader:t,fragmentShader:ce,uniforms:{...j,...n},blending:2,depthTest:!0,depthWrite:!1,transparent:!0}));return i.frustumCulled=!1,i},ot=new n;ot.add(at(w?6e4:2e5,oe),at(w?6e3:16e3,se,R));let z=v(2,2,!0),B=new S,V=new S,H=new S,U=new S,W=new S,G=new S,K=new c,q=new c,J=-1,Y=0,X=0,Z=!1,Q=0,st=-9,ct=0,lt=(O.x0+O.x1)/2,ut=0,$=g.still||scrollY>40||new URLSearchParams(location.search).has(`p`),dt=new S(-.18,.05,_(-.18));function en(e,t){let n=Math.min(e,t)-.035,r=Math.max(e,t)+.035;for(let e=0;e<256;e++){let t=O.x0+(O.x1-O.x0)*e/255,i=Math.round(255*y(.03,0,Math.max(n-t,t-r,0)));i>E[e]&&(ct+=i-E[e],E[e]=i)}D.needsUpdate=!0}return{resize(e,t){z.dispose(),z=v(e,t,!0),j.uRes.value.set(e,t)},render(e,t){J<0&&(J=e.t);let n=$?99:e.t-J,r=e.p,i=1-(1-te(n/3))**3,a=y(.34,.56,r),o=y(.46,.66,r),s=y(.02,.34,r),c=y(.44,.68,r);ut+=e.dt*(.035+.05*s*(1-c));let l=Math.max(1,.62/e.aspect),u=d(-2.2,e.portrait?-.1:-.62,i)+ut+s*2.4+c*.9+(e.pointer.has?e.pointer.x*.12:0),f=d(d(d(.16,.62,i),.52,s),.27,c),p=d(d(d(14,8.6,i)*l,1.55*Math.min(l,1.5),s**.8),8.5*l,c*c*(3-2*c));V.set(0,.1,-.35).lerp(dt,s*(1-c)),B.set(V.x+Math.sin(u)*Math.cos(f)*p,V.y+Math.sin(f)*p,V.z+Math.cos(u)*Math.cos(f)*p),Y+=((e.pointer.has?e.pointer.x:0)*.04-Y)*Math.min(1,e.dt*3),X+=((e.pointer.has?e.pointer.y:0)*.03-X)*Math.min(1,e.dt*3),T.fov=e.portrait?46:38,T.aspect=e.aspect,T.position.copy(B),T.up.set(0,1,0),T.lookAt(V),T.rotateY(-Y),T.rotateX(X),T.updateProjectionMatrix(),T.updateMatrixWorld(),de.multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse);let m=T.matrixWorld.elements;U.set(m[0],m[1],m[2]),W.set(m[4],m[5],m[6]),G.set(-m[8],-m[9],-m[10]);let h=Math.tan(T.fov*Math.PI/360);if(e.pointer.has&&e.pointer.moved){H.copy(G).addScaledVector(U,e.pointer.x*h*e.aspect).addScaledVector(W,e.pointer.y*h).normalize();let t=H.y<-.001?(.04-B.y)/H.y:-1;if(t>0&&t<60){if(q.set(B.x+H.x*t,B.z+H.z*t),e.t-st>.11&&(Q=(Q+1)%6,st=e.t,j.uTouch.value[Q].set(q.x,q.y,1,e.t)),Z&&a<.3&&n>3){let e=K.y-_(K.x),t=q.y-_(q.x);(e*t<=0||Math.abs(t)<.02)&&Math.max(q.x,K.x)>O.x0-.03&&Math.min(q.x,K.x)<O.x1+.03&&K.distanceTo(q)<1.5&&en(K.x,q.x)}K.copy(q),Z=!0}else Z=!1}if(ct>300&&a<.01){let e=0,t=0;for(let n=0;n<256;n++)e+=E[n]*n,t+=E[n];lt=O.x0+e/Math.max(1,t)/255*(O.x1-O.x0)}let ee=Math.round((et-O.x0)/(O.x1-O.x0)*255);R.uGate.value+=(Math.max(y(.1,.5,a),E[Math.max(0,Math.min(255,ee))]/255*.9)-R.uGate.value)*Math.min(1,e.dt*1.5),j.uCam.value.copy(B),j.uTime.value=e.t,j.uDawn.value=o,j.uD.value=a,j.uSeedX.value=lt,j.uFront.value=$?99:d(.3,12.5,te(n/2)),j.uHead.value=$?9:d(O.x0-.5,O.x1+.6,y(2.35,3.05,n))+(n<2.35?-9:0),j.uSun.value.set(.9,.1+.15*o,-.42).normalize();let v=rt.mat.uniforms;v.uRight.value.copy(U),v.uUp.value.copy(W),v.uFwd.value.copy(G),v.uTanAsp.value.set(h,e.aspect),rt.render(C,z),C.clearDepth(),C.render(nt,T),C.render(ot,T),ue.mat.uniforms.tSrc.value=z.texture,ue.render(C,t);let b=n>2.35&&n<3.6?Math.exp(-(n-3)*(n-3)*8):0;g.post.bloom=.9+.5*b+.2*Math.sin(Math.PI*a),g.post.exposure=d(1.15,.95,o)*y(-.1,.25,n+ +!!$),g.post.blur=.05*(1-i)+.03*b,g.post.aberration=.002+.004*b}}}var ue=new m(`precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; void main(){ o = vec4(texture(tSrc, vUv).rgb, 1.0); }`,{tSrc:{value:null}});export{le as createB};