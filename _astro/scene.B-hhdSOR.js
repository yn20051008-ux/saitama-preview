import{A as e,C as t,D as n,E as r,O as i,T as a,b as o,g as s,h as c,i as l,k as u,n as d,p as ee,r as f,s as p,u as m,v as h}from"./three.module.D7MYMk6u.js";import{c as g,d as te,f as _,i as ne,l as v,n as y,o as b,s as x,u as S}from"./core.CZytsLCp.js";var C=.36,w=S.border.x0-.45,T=S.border.x1+.45,E=y+`
uniform vec3 uCam, uSun; uniform float uTime, uDawn, uD, uSeedX, uC0, uC1, uCov, uGlow, uRise; uniform sampler2D uTrail; uniform sampler3D uN; uniform vec4 uTouch[4];
const float WALL_H = ${C.toFixed(3)}; const float WX0 = ${w.toFixed(4)}; const float WX1 = ${T.toFixed(4)};
const vec3 COLD = vec3(0.72, 0.86, 1.0); const vec3 AKA = vec3(1.0, 0.56, 0.24);
vec3 skyBase(vec3 rd){
  float y = max(rd.y, 0.0);
  vec3 night = mix(vec3(0.016, 0.030, 0.075), vec3(0.002, 0.004, 0.016), pow(y, 0.4));
  float az = max(dot(normalize(rd.xz + 1e-5), normalize(uSun.xz)), 0.0);
  vec3 hz = mix(vec3(0.22, 0.27, 0.44), vec3(1.25, 0.55, 0.24), pow(az, 2.5));
  vec3 dawn = mix(hz, vec3(0.07, 0.15, 0.36), pow(y, 0.42));
  float sd = max(dot(rd, uSun), 0.0);
  dawn += vec3(1.8, 0.95, 0.45) * pow(sd, 24.0) * 0.45 + vec3(2.5, 1.6, 0.9) * pow(sd, 1400.0) * 10.0;
  return mix(night, dawn, uDawn);
}
// 幕の上の位置（x, y）での状態：alive＝幕が残っている量、warm＝暁色への変化、front＝砕ける縁
vec3 wallState(float x, float y){
  float xe = smoothstep(WX0, WX0 + 0.5, x) * smoothstep(WX1, WX1 - 0.5, x);
  vec2 tuv = vec2((x - WX0) / (WX1 - WX0), y / WALL_H);
  float wipe = texture(uTrail, tuv).r;
  float F = uD * 2.6 - length(vec2(x - uSeedX, y * 0.9)) - 0.25 + wipe * 0.35 + (texture(uN, vec3(x * 0.7, y * 0.7, 0.3)).r - 0.5) * 0.25;
  float gone = smoothstep(0.0, 0.08, F);
  float warm = clamp(smoothstep(-0.9, 0.0, F) * step(0.001, uD) + smoothstep(0.0, 0.6, uD * 2.2 - y * 2.4), 0.0, 1.0);
  return vec3(xe * (1.0 - gone) * (1.0 - smoothstep(0.3, 0.75, wipe)), warm, smoothstep(-0.12, 0.0, F) * (1.0 - gone));
}
float wallAlive(float x){ return smoothstep(WX0, WX0 + 0.5, x) * smoothstep(WX1, WX1 - 0.5, x) * (1.0 - smoothstep(0.25, 0.8, uD)); }
`,re=E+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP;
void main(){ vP = vec3(aXZ.x, hOf(aXZ), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,ie=E+`in vec3 vP; out vec4 o;
float shadow(vec3 p, vec3 L){ float s = 1.0, t = 0.012; for (int i = 0; i < 22; i++) { vec3 q = p + L * t; float d = q.y - hOf(q.xz); s = min(s, 10.0 * d / t + 0.2); if (s < 0.02) break; t += 0.012 + t * 0.22; } return clamp(s, 0.0, 1.0); }
void main(){
  vec2 xz = vP.xz; vec3 raw = rawH(xz); float m = raw.x; vec3 V = uCam - vP; float dist = length(V); V /= dist;
  float e = 0.0045; vec3 n = normalize(vec3(hOf(xz - vec2(e, 0)) - hOf(xz + vec2(e, 0)), 2.0 * e, hOf(xz - vec2(0, e)) - hOf(xz + vec2(0, e))));
  float dw = xz.y - borderZ(xz.x); float wl = wallAlive(xz.x) * uGlow;
  float touch = 0.0; for (int i = 0; i < 4; i++) touch += uTouch[i].w * exp(-dot(xz - uTouch[i].xz, xz - uTouch[i].xz) / 0.02);
  vec3 col;
  if (m > 0.5) {
    float hi = smoothstep(0.0, 1700.0, m), slope = 1.0 - n.y;
    // 夜：藍の濃淡。星明かりと、後ろからの月の光
    vec3 moon = normalize(vec3(-0.45, 0.6, 0.66));
    vec3 nightC = mix(vec3(0.004, 0.008, 0.020), vec3(0.030, 0.045, 0.085), hi) * (0.25 + 1.5 * max(dot(n, moon), 0.0)) + vec3(0.002, 0.004, 0.010);
    nightC += vec3(0.03, 0.05, 0.11) * pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.5;
    // 夜明け：東からの光と長い影
    float sh = uDawn > 0.01 ? shadow(vP + n * 0.002, uSun) : 1.0;
    vec3 alb = mix(vec3(0.050, 0.060, 0.045), vec3(0.34, 0.30, 0.26), smoothstep(0.25, 0.7, slope + hi * 0.5));
    vec3 dayC = alb * (vec3(3.0, 1.5, 0.66) * max(dot(n, uSun), 0.0) * sh + vec3(0.10, 0.14, 0.24) * (0.5 + 0.5 * n.y));
    col = mix(nightC, dayC, uDawn);
    // 等高線の光（実データの形そのもの）
    float f = m / 100.0, fw = fwidth(f) * 1.4, ln = 1.0 - smoothstep(0.0, fw, abs(fract(f - 0.5) - 0.5));
    float f5 = m / 500.0, ln5 = 1.0 - smoothstep(0.0, fwidth(f5) * 2.0, abs(fract(f5 - 0.5) - 0.5));
    float lf = exp(-dist * 1.6) * (1.0 - smoothstep(0.5, 1.5, fw)) * smoothstep(0.02, 0.16, dist);
    col += mix(vec3(0.16, 0.36, 0.80), AKA * 1.2, uDawn * 0.7) * (ln * 0.10 + ln5 * 0.22) * lf * (1.0 - 0.7 * uDawn);
    col += (COLD * 0.5 + AKA * 1.4 * (ln + 0.25)) * touch * 0.5 * (1.0 - 0.8 * uDawn);
    // 幕の光が山肌を照らす
    vec3 toW = normalize(vec3(0.0, 0.35, -sign(dw)));
    col += mix(COLD, AKA, clamp(uD * 2.0, 0.0, 1.0)) * wl * exp(-abs(dw) * 1.7) * (0.12 + 1.2 * max(dot(n, toW), 0.0)) * (0.5 + ln * 1.0);
    col *= mix(0.55, 1.0, raw.y);
  } else {
    // 海：空と幕の映り込み
    vec2 w = xz * 60.0; vec3 wn = normalize(vec3((vnoise(w + uTime * 0.6) - 0.5) * 0.28, 1.0, (vnoise(w.yx * 1.3 - uTime * 0.5) - 0.5) * 0.28));
    vec3 R = reflect(-V, wn); R.y = abs(R.y); float fr = 0.03 + 0.97 * pow(1.0 - max(dot(wn, V), 0.0), 5.0);
    col = mix(vec3(0.004, 0.008, 0.020), vec3(0.02, 0.05, 0.08), uDawn) + skyBase(R) * fr;
    col += mix(COLD, AKA, clamp(uD * 2.0, 0.0, 1.0)) * wl * exp(-abs(dw) * 1.6) * (0.10 + fr * 1.5);
  }
  o = vec4(col, dist);
}`,ae=E+`in vec2 vUv; out vec4 o;
uniform sampler2D tScene; uniform vec3 uRight, uUp, uFwd; uniform vec2 uTanAsp; uniform float uSteps;
float cloud(vec3 p){
  float yn = (p.y - uC0) / (uC1 - uC0); if (yn < 0.0 || yn > 1.0) return 0.0;
  float prof = smoothstep(0.0, 0.18, yn) * smoothstep(1.0, 0.45, yn);
  vec3 q = vec3(p.x, p.y * 4.0, p.z) * 0.42 + vec3(0.012, 0.0, 0.035) * uTime;
  float n = texture(uN, q).r * 0.56 + texture(uN, q * 2.7 + 0.31).r * 0.30 + texture(uN, q * 6.9 - vec3(0.0, 0.0, 0.02) * uTime).r * 0.14;
  float d = smoothstep(uCov, uCov + 0.22, n * (0.55 + 0.6 * prof));
  for (int i = 0; i < 4; i++) { vec2 dd = p.xz - uTouch[i].xz; d *= 1.0 - uTouch[i].w * exp(-dot(dd, dd) / 0.012); }
  return d * prof;
}
vec3 stars(vec3 rd){
  vec3 c = vec3(0.0);
  for (int k = 0; k < 2; k++) { float sc = k == 0 ? 180.0 : 420.0; vec3 g = rd * sc, id = floor(g); vec3 h = hash33(id); vec3 f = fract(g) - 0.5 - (h - 0.5) * 0.7;
    float tw = 0.6 + 0.4 * sin(uTime * (2.0 + h.x * 5.0) + h.y * 40.0); c += vec3(0.8 + 0.2 * h.z, 0.86, 1.0) * smoothstep(0.09, 0.0, length(f)) * step(k == 0 ? 0.82 : 0.9, h.z) * tw * (k == 0 ? 2.6 : 1.0); }
  float mw = fbm2(rd.xz / (abs(rd.y) + 0.25) * 2.2 + 3.0); c += vec3(0.05, 0.065, 0.11) * pow(mw, 3.0) * 1.8;
  return c * smoothstep(0.02, 0.25, rd.y) * (1.0 - uDawn * 0.92);
}
void main(){
  vec2 nd = vUv * 2.0 - 1.0; vec3 rd = normalize(uFwd + uRight * nd.x * uTanAsp.x * uTanAsp.y + uUp * nd.y * uTanAsp.x); vec3 ro = uCam;
  vec4 sc = texture(tScene, vUv); float dist = sc.a; bool sky = dist > 900.0;
  vec3 col = sky ? skyBase(rd) + stars(rd) : sc.rgb;
  // 距離の霞（遠い稜線ほど淡い）
  if (!sky) { vec3 hz = skyBase(normalize(vec3(rd.x, 0.03, rd.z))); float fg = 1.0 - exp(-dist * mix(0.20, 0.28, uDawn)); col = mix(col, hz * mix(0.7, 0.8, uDawn), fg * fg * 0.95 + fg * 0.05); }
  // 幕との交点
  float tc = -1.0; { float t = (borderZ(ro.x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); for (int i = 0; i < 4; i++) { float x = ro.x + rd.x * t; t = (borderZ(x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); } vec3 pc = ro + rd * t; if (t > 0.0 && pc.y > 0.0 && pc.y < WALL_H * 1.5 * uRise && pc.x > WX0 && pc.x < WX1) tc = t; }
  float jit = hash21(gl_FragCoord.xy + fract(uTime) * 61.0);
  float tA = (uC0 - ro.y) / rd.y, tB = (uC1 - ro.y) / rd.y; float t0 = max(0.0, min(tA, tB)), t1 = min(min(dist, 9.0), max(tA, tB));
  vec3 acc = vec3(0.0); float T = 1.0; bool wallDone = tc < 0.0 || tc > dist;
  vec3 wallC = vec3(0.0); float wallA = 0.0;
  if (!wallDone) {
    vec3 pc = ro + rd * tc; vec3 st = wallState(pc.x, pc.y); float y = pc.y;
    float yr = y / (WALL_H * 1.5 * max(uRise, 0.01));
    float xw = pc.x + 0.012 * sin(y * 9.0 - uTime * 0.7) + 0.006 * sin(y * 23.0 + uTime * 1.1);
    float rayH = texture(uN, vec3(xw * 1.1, 0.37, -uTime * 0.012)).r; yr /= 0.5 + 0.7 * rayH;
    float base = (exp(-y * 9.0) * 0.5 + 0.30) * smoothstep(1.0, 0.2, yr);
    // 幕のひだ：太い光の柱と細い筋が、ゆっくり上へ流れる
    float ray = texture(uN, vec3(xw * 1.1, 0.37, y * 0.02 - uTime * 0.012)).r; ray = smoothstep(0.25, 0.85, ray);
    float fine = texture(uN, vec3(xw * 6.5, 0.71, y * 0.05 - uTime * 0.05)).r;
    float thread = texture(uN, vec3(xw * 31.0, 0.13, y * 0.11 - uTime * 0.16)).r;
    float pat = 0.25 + 1.1 * ray + 0.7 * fine * fine + 0.5 * pow(thread, 3.0);
    vec3 c = mix(COLD, AKA * 1.5, st.y);
    float inten = base * pat * (1.0 + 0.6 * st.y) + st.z * 1.6;
    // 拭った穴の縁が暁色に光る
    vec2 tuv = vec2((pc.x - WX0) / (WX1 - WX0), y / WALL_H); float wp = texture(uTrail, tuv).r; float rim = smoothstep(0.08, 0.45, wp) * smoothstep(0.85, 0.5, wp);
    wallC = c * inten * st.x * 1.5 + AKA * rim * 0.9 * (1.0 - smoothstep(-0.5, 0.0, uD * 2.6 - length(vec2(pc.x - uSeedX, y * 0.9)) - 0.25)) * smoothstep(1.2, 0.6, yr) * smoothstep(WX0, WX0 + 0.5, pc.x) * smoothstep(WX1, WX1 - 0.5, pc.x);
    wallA = clamp(st.x * (0.30 + 0.70 * exp(-y * 5.0)) * smoothstep(1.0, 0.5, yr) * 0.94, 0.0, 1.0);
    wallC *= smoothstep(0.0, 0.05, tc);
  }
  if (!wallDone && tc <= t0) { acc += T * wallC; T *= 1.0 - wallA; wallDone = true; }
  if (t1 > t0) {
    float n = uSteps, dt = (t1 - t0) / n; vec3 L = normalize(mix(vec3(-0.45, 0.6, 0.66), uSun, uDawn));
    for (float i = 0.0; i < n; i++) {
      float t = t0 + (i + jit) * dt; if (!wallDone && t > tc) { acc += T * wallC; T *= 1.0 - wallA; wallDone = true; }
      vec3 p = ro + rd * t; float d = cloud(p);
      if (d > 0.002) {
        float dl = cloud(p + L * 0.010); float yn = (p.y - uC0) / (uC1 - uC0);
        float lit = exp(-dl * 3.2);
        vec3 nightC = vec3(0.010, 0.017, 0.038) * (0.2 + 2.4 * lit) * (0.3 + 1.0 * yn) + vec3(0.050, 0.068, 0.110) * lit * lit * yn;
        vec3 dayC = vec3(1.25, 0.66, 0.36) * lit * (0.25 + yn) + vec3(0.10, 0.14, 0.27) * (0.4 + 0.6 * yn);
        vec3 c = mix(nightC, dayC, uDawn);
        float dw = p.z - borderZ(p.x); c += mix(COLD, AKA, clamp(uD * 2.0, 0.0, 1.0)) * wallAlive(p.x) * uGlow * (exp(-abs(dw) * 3.5) * 0.8 + exp(-abs(dw) * 0.8) * 0.22) * (0.4 + 0.9 * lit);
        for (int k = 0; k < 4; k++) { vec2 dd = p.xz - uTouch[k].xz; c += AKA * uTouch[k].w * exp(-dot(dd, dd) / 0.03) * 0.3 * (1.0 - 0.9 * uDawn); }
        float a = 1.0 - exp(-d * dt * 55.0); acc += T * a * c; T *= 1.0 - a; if (T < 0.02) break;
      }
    }
  }
  if (!wallDone) { acc += T * wallC; T *= 1.0 - wallA; }
  col = acc + col * T;
  // 幕の近くの空気が光る
  o = vec4(col, dist);
}`,oe=E+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; out vec4 vC; out float vDist;
void main(){
  float x = mix(WX0 + 0.3, WX1 - 0.3, aSeed.x), y = WALL_H * 1.3 * aSeed.y * aSeed.y; float z = borderZ(x);
  vec2 tuv = vec2((x - WX0) / (WX1 - WX0), y / WALL_H); float wipe = textureLod(uTrail, tuv, 0.0).r;
  float F = uD * 2.6 - length(vec2(x - uSeedX, y * 0.9)) - 0.25 + wipe * 0.35 + (textureLod(uN, vec3(x * 0.7, y * 0.7, 0.3), 0.0).r - 0.5) * 0.25;
  float age = max(F, 0.0) * 0.75; float born = step(0.0, F);
  vec3 r = hash33(vec3(aSeed.zw * 91.7, aSeed.x * 13.0)) - 0.5;
  float tt = uTime * (0.25 + aSeed.z * 0.3);
  vec3 p = vec3(x, y, z);
  // 上へ、東の空へ。渦を巻きながら昇る
  vec3 drift = vec3(0.55 + r.x * 0.5, 0.42 + aSeed.w * 0.9, r.z * 0.9 - 0.05);
  p += drift * age * (0.10 + 0.16 * age) + vec3(sin(tt * 3.0 + r.y * 30.0), cos(tt * 2.3 + r.x * 30.0), sin(tt * 2.7 + r.z * 30.0)) * 0.03 * min(age * 3.0, 1.0);
  p += r * 0.05 * smoothstep(0.0, 0.2, age);
  vec4 cp = uVP * vec4(p, 1.0); gl_Position = cp; vDist = length(p - uCam);
  float fade = born * smoothstep(2.4, 1.2, age) * (1.0 - smoothstep(0.7, 1.0, uDawn));
  float flash = exp(-age * 9.0);
  gl_PointSize = clamp((2.2 + 5.0 * aSeed.w + flash * 6.0) * uRes.y / 900.0 / max(vDist, 0.05) * 0.2, 1.5, 30.0) * (0.4 + 0.6 * fade);
  vC = vec4(mix(AKA * vec3(1.25, 1.0, 0.8), vec3(1.0, 0.93, 0.82), flash) * (1.2 + flash * 5.0), fade);
  if (fade <= 0.001) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,se=`precision highp float; in vec4 vC; in float vDist; out vec4 o; uniform sampler2D tScene; uniform vec2 uRes;
void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); a *= a; float sd = texture(tScene, gl_FragCoord.xy / uRes).a; if (vDist > sd) discard; o = vec4(vC.rgb * a * vC.a, 1.0); }`,ce=E+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform sampler2D uPath; uniform float uSWall, uGate; out vec4 vC; out float vDist;
void main(){
  float dir = aSeed.w < 0.5 ? 1.0 : -1.0; float sp = 0.012 + aSeed.z * 0.014;
  float s = fract(aSeed.x + dir * uTime * sp);
  // 幕が閉じている間は、自分の側だけを流れ、幕の手前で溜まる
  float side = aSeed.w < 0.5 ? 0.0 : 1.0; // 0: 北側（s < uSWall）を南へ / 1: 南側を北へ
  float sClosed = side < 0.5 ? s * uSWall : uSWall + (1.0 - s) * (1.0 - uSWall); // 幕へ近づくほど端に寄る
  float pile = pow(side < 0.5 ? s : s, 1.0);
  float sOpen = s;
  float sv = mix(sClosed, sOpen, uGate);
  float near = 1.0 - smoothstep(0.0, 0.035, abs(sv - uSWall));
  vec2 xz = texture(uPath, vec2(sv, 0.5)).xy; vec2 xz2 = texture(uPath, vec2(sv + 0.004, 0.5)).xy; vec2 tn = normalize(xz2 - xz + 1e-6); vec2 nr = vec2(-tn.y, tn.x);
  float lat = (aSeed.y - 0.5); xz += nr * lat * lat * sign(lat) * 4.0 * (0.010 + 0.03 * near * (1.0 - uGate));
  vec3 p = vec3(xz.x, hOf(xz) + 0.0035 + 0.006 * near * (1.0 - uGate) * aSeed.z, xz.y);
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  float tw = 0.6 + 0.4 * sin(uTime * 4.0 + aSeed.x * 200.0);
  gl_PointSize = clamp((1.6 + 3.0 * aSeed.z) * uRes.y / 900.0 / max(vDist, 0.04) * 0.3, 1.5, 22.0);
  vC = vec4(mix(vec3(1.0, 0.62, 0.26), vec3(1.0, 0.86, 0.6), aSeed.z) * (1.6 + 2.5 * near * (1.0 - uGate) + 1.5 * uGate) * tw, exp(-vDist * 0.5));
}`;function D(y){let{renderer:E,terrain:D,mobile:O}=y,k=new h(60,1,.005,40),le=new c,A=new Uint8Array(24576),j=new p(A,256,96,t,n);j.minFilter=j.magFilter=ee,j.wrapS=j.wrapT=l,j.needsUpdate=!0;let ue=te(S.ridge),M=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=ue.at(t/1e3),i=Math.abs(r-b(n));i<e&&(e=i,M=t/1e3)}}let de=ue.at(M)[0],N={uH:{value:D.tex},uBorder:{value:y.border},uBX:{value:new i(S.border.x0,S.border.x1)},uN:{value:y.noise},uTrail:{value:j},uCam:{value:new u},uSun:{value:new u(.9,.1,-.4).normalize()},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:-.2},uC0:{value:.006},uC1:{value:.05},uCov:{value:.3},uGlow:{value:1},uRise:{value:1},uTouch:{value:[new e,new e,new e,new e]},uVP:{value:le},uRes:{value:new i(1,1)},tScene:{value:null}},P=O?520:1040,F=O?600:1200,et=new Float32Array(P*F*2),I=new Uint32Array((P-1)*(F-1)*6),L=0;for(let e=0;e<F;e++)for(let t=0;t<P;t++)et[L++]=v(-3.7430000000000003,3.7430000000000003,t/(P-1)),et[L++]=v(-5.5,5.5,e/(F-1));L=0;for(let e=0;e<F-1;e++)for(let t=0;t<P-1;t++){let n=e*P+t;I[L++]=n,I[L++]=n+P,I[L++]=n+1,I[L++]=n+1,I[L++]=n+P,I[L++]=n+P+1}let tt=new f;tt.setAttribute(`aXZ`,new d(et,2)),tt.setIndex(new d(I,1));let nt=new s(tt,new r({glslVersion:m,vertexShader:re,fragmentShader:ie,uniforms:N}));nt.frustumCulled=!1;let rt=new a;rt.add(nt);let it=new ne(ae,{...N,uRight:{value:new u},uUp:{value:new u},uFwd:{value:new u},uTanAsp:{value:new i},uSteps:{value:O?20:40}}),at=e=>{let t=new Float32Array(e*4),n=987654321;for(let e=0;e<t.length;e++)n=n*1664525+0x3c6ef35f>>>0,t[e]=n/4294967296;let r=new f;return r.setAttribute(`aSeed`,new d(t,4)),r.setDrawRange(0,e),r},ot=(e,t,n={})=>{let i=new o(at(e),new r({glslVersion:m,vertexShader:t,fragmentShader:se,uniforms:{...N,...n},blending:2,depthTest:!1,depthWrite:!1,transparent:!0}));return i.frustumCulled=!1,i},R={uPath:{value:ue.tex},uSWall:{value:M},uGate:{value:0}},st=new a;st.add(ot(O?9e4:26e4,oe),ot(O?9e3:3e4,ce,R));let z=[[-.5,5.3],[-.3,4],[-.05,2.9],[.4,2.1],[.72,1.35],[.5,.75],[.05,.32],[-.18,b(-.18)],[-.2,-.85],[-.02,-1.7],[.25,-2.7]],ct=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i),B=new Float32Array(500),V=new Float32Array(500),H=new Float32Array(500);for(let e=0;e<500;e++){let t=e/499*(z.length-1),n=Math.min(z.length-2,Math.floor(t)),r=t-n,i=e=>z[Math.max(0,Math.min(z.length-1,e))];B[e]=ct(i(n-1)[0],i(n)[0],i(n+1)[0],i(n+2)[0],r),V[e]=ct(i(n-1)[1],i(n)[1],i(n+1)[1],i(n+2)[1],r)}for(let e=0;e<500;e++){let t=0;for(let n=-6;n<=14;n++){let r=Math.max(0,Math.min(499,e+n));for(let e of[-.03,0,.03])t=Math.max(t,D.height(B[r]+e,V[r]),D.height(B[r],V[r]+e))}H[e]=t+.05}for(let e=0;e<14;e++){let e=H.slice();for(let t=1;t<499;t++)H[t]=Math.max(e[t]*.5+(e[t-1]+e[t+1])*.25,e[t]-.004)}let U=(e,t)=>{let n=x(e)*499,r=Math.min(498,Math.floor(n)),i=n-r;return t.set(v(B[r],B[r+1],i),v(H[r],H[r+1],i),v(V[r],V[r+1],i))},W=g(2,2,!0),G=new u,K=new u,q=new u,J=new u,lt=new u,ut=new u,dt=new u,en=new u,Y=0,tn=0,X=-1,Z=0,nn=0,rn=-.18,Q=0,an=0,$=y.still||scrollY>40||new URLSearchParams(location.search).has(`p`);function on(e,t,n){let r=(e-w)/(T-w)*256,i=t/C*96,a=n/(T-w)*256,o=n/C*96*.9;for(let e=Math.max(0,Math.floor(i-o));e<=Math.min(95,Math.ceil(i+o));e++)for(let t=Math.max(0,Math.floor(r-a));t<=Math.min(255,Math.ceil(r+a));t++){let n=Math.hypot((t-r)/a,(e-i)/o),s=Math.round(255*_(1,.35,n)),c=e*256+t;s>A[c]&&(nn+=s-A[c],A[c]=s)}j.needsUpdate=!0}return{resize(e,t){W.dispose(),W=g(e,t,!0),N.uRes.value.set(e,t)},render(e,t){X<0&&(X=e.t);let n=$?99:e.t-X,r=e.p,i=1-(1-x(n/3.1))**3,a=r<.36?v(0,.19,r/.36):r<.47?v(.19,.25,(r-.36)/.11):r<.56?v(.25,.335,_(.47,.56,r)):v(.335,.52,x((r-.56)/.16)),o=v(0,.415,i)+a+.004*Math.sin(e.t*.23)*i,s=_(.335,.48,r),c=_(.395,.62,r);U(o,G),U(o+.055,K);let l=(1-i)**1.6;G.y+=+l,K.y-=.045+l*.05,U(o+.055+l*.5,q),K.x=q.x,K.z=q.z;let u=_(.52,.68,o)*(1-_(.7,.78,o));K.y+=u*.11,G.y+=u*.015+_(.74,1,o)*.07,K.y+=_(.74,.9,o)*.02,Y+=((e.pointer.has?e.pointer.x:0)*.1-Y)*Math.min(1,e.dt*3),tn+=((e.pointer.has?e.pointer.y:0)*.05-tn)*Math.min(1,e.dt*3);let d=en.lengthSq()>0?G.distanceTo(en)/Math.max(e.dt,.001):0;en.copy(G),Z+=(d-Z)*Math.min(1,e.dt*6);let ee=Math.min(1,Z*.6)*.004;G.x+=Math.sin(e.t*31)*ee,G.y+=Math.sin(e.t*37+1)*ee,k.fov=e.portrait?84:62,k.aspect=e.aspect,k.position.copy(G),k.up.set(Math.sin(Y*.6)*.5+U(o+.03,q).sub(U(o,J)).normalize().x*0,1,0).normalize(),k.lookAt(K),k.rotateY(-Y),k.rotateX(tn),k.updateProjectionMatrix(),k.updateMatrixWorld(),le.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse);let f=k.matrixWorld.elements;lt.set(f[0],f[1],f[2]),ut.set(f[4],f[5],f[6]),dt.set(-f[8],-f[9],-f[10]);let p=Math.tan(k.fov*Math.PI/360);if(e.pointer.has){if(J.copy(dt).addScaledVector(lt,e.pointer.x*p*e.aspect).addScaledVector(ut,e.pointer.y*p).normalize(),e.pointer.moved&&s<.9){let e=(b(G.x)-G.z)/(Math.abs(J.z)>1e-4?J.z:1e-4);for(let t=0;t<5;t++)e=(b(G.x+J.x*e)-G.z)/(Math.abs(J.z)>1e-4?J.z:1e-4);let t=G.x+J.x*e,n=G.y+J.y*e;e>0&&e<3.2&&t>w&&t<T&&n>D.height(t,b(t))-.02&&n<C&&on(t,Math.max(0,n),v(.035,.1,x(e/2)))}let t=J.y<-.01?(N.uC1.value*.7-G.y)/J.y:-1;t>0&&t<4&&(e.pointer.moved||e.t-an>.25)&&(e.t-an>.12&&(Q=(Q+1)%4,an=e.t),N.uTouch.value[Q].set(G.x+J.x*t,0,G.z+J.z*t,1))}if(N.uTouch.value.forEach((t,n)=>{n!==Q||!e.pointer.has?t.w*=Math.exp(-e.dt*.9):t.w=Math.max(t.w*Math.exp(-e.dt*.25),e.pointer.moved?1:t.w)}),nn>2e3&&s<.02){let e=0,t=0;for(let n=0;n<256;n++){let r=0;for(let e=0;e<96;e++)r+=A[e*256+n];e+=r*n,t+=r}rn=w+e/Math.max(1,t)/256*(T-w)}let m=0;{let e=Math.round((de-w)/(T-w)*256);for(let t=0;t<12;t++)m=Math.max(m,A[t*256+Math.max(0,Math.min(255,e))]/255)}R.uGate.value+=(Math.max(_(.55,.95,s),m*.85)-R.uGate.value)*Math.min(1,e.dt*1.5),N.uCam.value.copy(G),N.uTime.value=e.t,N.uDawn.value=c,N.uD.value=s,N.uSeedX.value=rn,N.uGlow.value=1,N.uSun.value.set(.9,.05+.2*c,-.42).normalize(),N.uC1.value=.044-c*.008,N.uCov.value=.36+c*.05,N.uRise.value=$?1:v(.3,1,1-(1-_(1,2.9,n))**2);let h=it.mat.uniforms;h.uRight.value.copy(lt),h.uUp.value.copy(ut),h.uFwd.value.copy(dt),h.uTanAsp.value.set(p,e.aspect),E.setRenderTarget(W),E.setClearColor(0,0),E.clear(!0,!0,!1);let g=E.getContext();g.clearBufferfv(g.COLOR,0,[0,0,0,1e3]),E.render(rt,k),N.tScene.value=W.texture,it.render(E,t),E.render(st,k),y.post.blur=Math.min(.22,Z*.09)*(1-_(3.2,4.2,n)*.5),y.post.bloom=.85,y.post.exposure=v(1.15,.85,c)*(1+1.6*l)*(1-.45*Math.sin(Math.PI*x(s)))*_(-.15,.2,n+ +!!$)}}}export{D as createA};