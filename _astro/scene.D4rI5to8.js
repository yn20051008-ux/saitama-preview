import{A as e,C as t,E as n,F as r,I as i,L as a,M as o,N as s,O as c,P as l,S as u,T as d,_ as f,b as p,c as m,d as h,f as ee,g,h as _,i as v,j as te,k as ne,l as re,m as y,r as b,s as x,t as S,u as C,v as w,w as T,x as E,y as D}from"./core.C-H63YFP.js";var ie=.36,ae=h.border.x0-.45,oe=h.border.x1+.45,O=new i((139.65-127.75)*S,0,2.1400000000000006),k=`
precision highp float; precision highp sampler3D;
uniform sampler2D uH, uBorder, uLand, uTrail, uStitch; uniform sampler3D uN; uniform vec2 uBX, uHSize, uRes, uLC; uniform vec4 uMap;
uniform vec3 uCam, uSun, uMoon, uSai;
uniform float uTime, uDawn, uD, uSeedX, uYS, uB, uMorph, uGoldA, uWall, uRise, uC0, uC1, uCov, uStripe, uMist, uMoonK, uCut, uSaiK, uLineK, uHazeK, uJP, uBillow, uLift;
uniform vec4 uTouch[4];
const float COS = ${S.toFixed(6)}; const float HS = ${b.toExponential(6)};
const float WALL_H = ${ie.toFixed(3)}; const float WX0 = ${ae.toFixed(4)}; const float WX1 = ${oe.toFixed(4)};
const vec3 COLD = vec3(0.72, 0.86, 1.0); const vec3 AKA = vec3(1.0, 0.56, 0.24);
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y); }
float fbm2(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
vec2 uvOf(vec2 xz){ return (xz - uMap.xy) / uMap.zw; }
const vec3 PORC = vec3(0.908, 0.933, 0.925); const vec3 SUMI = vec3(0.022, 0.034, 0.055);
// 標高データのある範囲の内側で1、縁で0（縁の外は平らな面へつなぐ）
float inMap(vec2 xz){ vec2 u = uvOf(xz), e = min(u, 1.0 - u); return smoothstep(0.0, 0.035, min(e.x, e.y)); }
vec2 rawH(vec2 xz){ return texture(uH, uvOf(xz)).rg; }
float hOf(vec2 xz){ return max(texture(uH, uvOf(xz)).r, 0.0) * HS * uYS * inMap(xz); }
// なめらかな補間（3次のBスプライン）で読む標高(m)。等高線と近くの山肌に使う
float elevBic(vec2 xz){
  vec2 st = uvOf(xz) * uHSize - 0.5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0, w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (i + w1 / g0 - 0.5) / uHSize, h1 = (i + w3 / g1 + 1.5) / uHSize;
  return g0.y * (g0.x * textureLod(uH, vec2(h0.x, h0.y), 0.0).r + g1.x * textureLod(uH, vec2(h1.x, h0.y), 0.0).r) + g1.y * (g0.x * textureLod(uH, vec2(h0.x, h1.y), 0.0).r + g1.x * textureLod(uH, vec2(h1.x, h1.y), 0.0).r);
}
float landWide(vec2 xz){ return texture(uLand, vec2((xz.x / COS + 15.75) / 36.0, (xz.y + 12.0) / 24.0)).r; }
float borderZ(float x){ return texture(uBorder, vec2((x - uBX.x) / (uBX.y - uBX.x), 0.5)).r; }
float bxOf(float x){ return clamp((x - uBX.x) / (uBX.y - uBX.x), 0.0, 1.0); }
float inB(float x){ return smoothstep(uBX.x - 0.01, uBX.x + 0.02, x) * smoothstep(uBX.y + 0.01, uBX.y - 0.02, x); }
// 雲の濃淡の場（なめらかな雑音）。この等しい値を結ぶ線が、雲の中の光の縞になり、等高線へ形を変える
float nsm(vec2 p){ vec2 q = p * 64.0, i = floor(q), f = fract(q); f = f * f * f * (f * (f * 6.0 - 15.0) + 10.0); return texture(uN, vec3((i + f + 0.5) / 64.0, 0.371)).r; }
float cfield(vec2 xz){ vec2 d = uTime * vec2(0.0011, 0.0031); return (nsm(xz * 0.021 + d) * 0.7 + nsm(xz * 0.057 - d * 1.7 + 0.31) * 0.3) * 13.0; }
float touchAt(vec2 xz, float r2){ float s = 0.0; for (int i = 0; i < 4; i++) { vec2 d = xz - uTouch[i].xy; s += uTouch[i].z * exp(-dot(d, d) / r2) * exp(-max(uTime - uTouch[i].w, 0.0) * 0.8); } return s; }
float rippleOf(vec2 xz){ float w = 0.0; for (int i = 0; i < 4; i++) { float age = uTime - uTouch[i].w; if (uTouch[i].z > 0.5 && age < 4.0) { float d = length(xz - uTouch[i].xy); w += sin(d * 42.0 - age * 9.0) * exp(-d * 4.5) * exp(-age * 1.1) * smoothstep(0.0, 0.15, age * 3.0 - d); } } return w; }
vec3 skyC(vec3 rd){
  float y = max(rd.y, 0.0);
  vec3 night = mix(vec3(0.020, 0.036, 0.088), vec3(0.003, 0.006, 0.020), pow(y, 0.4));
  float md = max(dot(rd, uMoon), 0.0);
  night += vec3(0.10, 0.14, 0.24) * (pow(md, 5.0) * 0.5 + pow(md, 60.0) * 1.2) + vec3(2.6, 2.8, 3.0) * smoothstep(0.99962, 0.99982, md);
  float az = max(dot(normalize(rd.xz + 1e-5), normalize(uSun.xz)), 0.0);
  vec3 hz = mix(vec3(0.22, 0.27, 0.44), vec3(1.25, 0.55, 0.24), pow(az, 2.5));
  vec3 dawn = mix(hz, vec3(0.07, 0.15, 0.36), pow(y, 0.42));
  float sd = max(dot(rd, uSun), 0.0);
  dawn += vec3(1.8, 0.95, 0.45) * pow(sd, 24.0) * 0.45 + vec3(2.5, 1.6, 0.9) * pow(sd, 1400.0) * 10.0;
  return mix(night, dawn, uDawn);
}
vec3 seaC(vec2 xz, vec3 V, float dist){
  vec2 w = xz * 60.0; vec3 wn = normalize(vec3((vnoise(w + uTime * 0.6) - 0.5) * 0.28, 1.0, (vnoise(w.yx * 1.3 - uTime * 0.5) - 0.5) * 0.28)); wn = normalize(mix(wn, vec3(0.0, 1.0, 0.0), smoothstep(0.25, 2.2, dist)));
  vec3 R = reflect(-V, wn); R.y = abs(R.y); float fr = 0.03 + 0.97 * pow(1.0 - max(dot(wn, V), 0.0), 5.0);
  vec3 a = mix(vec3(0.004, 0.008, 0.020), vec3(0.02, 0.05, 0.08), uDawn) + skyC(R) * fr * mix(1.0, 0.75, uDawn);
  vec2 d = xz - uCam.xz; float far = 1.0 - exp(-length(d) * 0.09), az = max(dot(normalize(d + 1e-5), normalize(uSun.xz)), 0.0);
  vec3 b = mix(mix(vec3(0.0015, 0.003, 0.010), vec3(0.008, 0.016, 0.045), far), mix(mix(vec3(0.022, 0.036, 0.110), vec3(0.20, 0.10, 0.12), az * az * 0.7), mix(vec3(0.16, 0.15, 0.30), vec3(1.05, 0.50, 0.22), pow(az, 1.5)), far * far), uDawn);
  return mix(a, b, uB);
}
// 標高データの無い陸（日本列島など）：平らな面と、岸の線だけ
vec3 landFlat(float lw, float fwl){
  vec3 base = mix(mix(vec3(0.007, 0.011, 0.022), vec3(0.17, 0.125, 0.095), uDawn), mix(vec3(0.003, 0.006, 0.016), vec3(0.030, 0.030, 0.060), uDawn), uB);
  float coast = 1.0 - smoothstep(0.0, max(fwl, 0.004) * 1.6, abs(lw - 0.5));
  return base + mix(vec3(0.10, 0.30, 0.55), vec3(1.0, 0.62, 0.30), max(uDawn, uGoldA)) * coast * (0.25 + 0.6 * max(uB, uGoldA));
}
vec3 saiRings(vec2 xz){ float d = length(xz - uSai.xz), ph = fract(uTime / 3.0), r = ph * 1.5; return vec3(1.0, 0.72, 0.40) * uSaiK * (exp(-pow((d - r) / 0.035, 2.0)) * (1.0 - ph) * 1.6 + exp(-d * d / 0.003) * (2.0 + 1.2 * sin(uTime * 2.1))); }
float wallX(float x){ return smoothstep(WX0, WX0 + 0.5, x) * smoothstep(WX1, WX1 - 0.5, x); }
`,se=k+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP; out float vRip;
void main(){ vRip = rippleOf(aXZ) * uB; float h = hOf(aXZ); vP = vec3(aXZ.x, h + vRip * 0.022 * (0.4 + step(0.0001, h)), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,A=`float inkMask(){ if (uLift < 0.0005) return 0.0; vec2 uv = gl_FragCoord.xy / uRes; float r = length((uv - uLC) * vec2(uRes.x / uRes.y, 1.0)), R = uLift * 2.9; return 1.0 - smoothstep(R - 0.55, R, r); }
`,ce=k+A+`in vec3 vP; in float vRip; out vec4 o;
float shadow(vec3 p, vec3 L){ float s = 1.0, t = 0.012; for (int i = 0; i < 22; i++) { vec3 q = p + L * t; float d = q.y - hOf(q.xz); s = min(s, 10.0 * d / t + 0.2); if (s < 0.02) break; t += 0.012 + t * 0.22; } return clamp(s, 0.0, 1.0); }
// 画面上の太さが一定の線。線が画素より細かく詰まる距離では、線をやめて淡い面にする
float lineOf(float f, float wpx){ float fw = fwidth(f); float l = 1.0 - smoothstep(fw * (wpx - 1.0) * 0.5, fw * (wpx + 1.0) * 0.5, abs(fract(f - 0.5) - 0.5)); return mix(l, 0.14 * wpx, smoothstep(0.18, 0.5, fw)); }
void main(){
  vec2 xz = vP.xz; vec2 rh = rawH(xz); vec3 V = uCam - vP; float dist = length(V); V /= dist;
  float foot = length(fwidth(uvOf(xz) * uHSize)), em = inMap(xz); vec2 eu = min(uvOf(xz), 1.0 - uvOf(xz)); float emW = smoothstep(0.0, 0.22, min(eu.x, eu.y));
  float m = mix(elevBic(xz), rh.x, smoothstep(0.7, 1.6, foot)), pen = smoothstep(0.3, 0.7, rh.y);
  float e = clamp(dist * 0.004, 0.0045, 0.03); vec3 n = normalize(vec3(hOf(xz - vec2(e, 0)) - hOf(xz + vec2(e, 0)), 2.0 * e, hOf(xz - vec2(0, e)) - hOf(xz + vec2(0, e))));
  float dz = xz.y - borderZ(xz.x), ad = abs(dz), ib = inB(xz.x) * pen, st = texture(uStitch, vec2(bxOf(xz.x), 0.5)).r;
  float touch = touchAt(xz, 0.03);
  // 線の場：雲の濃淡（0）から標高（1）へ。触れた所は先に標高の線になる
  float mo = clamp(uMorph + touch * 1.2 * step(0.001, uMorph + uB), 0.0, 1.0);
  float f1 = mix(cfield(xz), m > 0.0 ? m / 100.0 : m / 250.0, mo);
  float l1 = lineOf(f1, 1.3), l5 = lineOf(f1 / 5.0, 2.1), l02 = lineOf(f1 * 5.0, 1.0) * (1.0 - smoothstep(0.10, 0.30, fwidth(f1 * 5.0))) * step(0.0, m);
  float L = l1 * 0.55 + l5 * 1.0 + l02 * 0.22;
  // 光の波：線から南北へ同じ速さで広がり、等高線を1本ずつ灯す
  float li = floor(m / 100.0), jit = hash21(vec2(li * 7.3, floor(xz.x * 5.0 + li * 0.37)));
  float arrive = uD * 7.4 - length(vec2((xz.x - uSeedX) * 0.75, dz)) - jit * 0.45;
  float lit = smoothstep(0.0, 0.04, arrive) * step(0.0005, uD), flash = lit * exp(-max(arrive, 0.0) * 2.6);
  float closed = max(smoothstep(0.35, 0.8, st), smoothstep(0.02, 0.22, uD));
  float gapW = 0.05 * (1.0 - closed) * uCut * ib;
  float inGap = gapW > 0.0005 ? 1.0 - smoothstep(gapW * 0.85, gapW, ad) : 0.0, endGlow = gapW > 0.0005 ? smoothstep(gapW * 2.6, gapW, ad) * (1.0 - inGap) : 0.0;
  float nearK = clamp(dist / 5.0, 0.3, 1.0);
  vec3 col; float wl = uWall * wallX(xz.x);
  if (m > 0.0) {
    float hi = smoothstep(0.0, 1700.0, m), slope = 1.0 - n.y;
    // A の見え方：夜は月明かりの藍、夜明けは東からの光と長い影
    vec3 nightC = mix(vec3(0.005, 0.010, 0.024), vec3(0.036, 0.054, 0.10), hi) * (0.3 + 1.6 * max(dot(n, uMoon), 0.0)) + vec3(0.002, 0.004, 0.010);
    nightC += vec3(0.03, 0.05, 0.11) * pow(1.0 - max(dot(n, V), 0.0), 3.0) * 0.5;
    float sh = uDawn > 0.01 && uB < 0.99 ? shadow(vP + n * 0.002, uSun) : 1.0;
    vec3 alb = mix(vec3(0.050, 0.060, 0.045), vec3(0.34, 0.30, 0.26), smoothstep(0.25, 0.7, slope + hi * 0.5));
    vec3 dayC = alb * (vec3(3.0, 1.5, 0.66) * max(dot(n, uSun), 0.0) * sh + vec3(0.10, 0.14, 0.24) * (0.5 + 0.5 * n.y));
    vec3 colA = mix(nightC, dayC, uDawn);
    vec3 toW = normalize(vec3(0.0, 0.35, -sign(dz)));
    colA += COLD * wl * exp(-ad * 1.7) * (0.12 + 1.2 * max(dot(n, toW), 0.0)) * (0.5 + l1);
    colA *= mix(0.55, 1.0, max(rh.y, uJP));
    // B の見え方：暗い面に光る等高線
    vec3 ec = mix(vec3(0.04, 0.20, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.0, 900.0, m)); ec = mix(ec, vec3(0.86, 0.96, 1.0), smoothstep(700.0, 2000.0, m));
    ec = mix(vec3(0.42, 0.62, 1.0), ec, mo);
    float pulse = 0.62 + 0.38 * sin(li * 1.7 + uTime * 1.6 + xz.x * 2.0 + xz.y * 1.3);
    float sweep = exp(-abs(fract(m / 2400.0 - uTime * 0.11) - 0.5) * 16.0), scan = exp(-abs(fract((xz.y + 5.0) / 3.3 + uTime * 0.07) - 0.5) * 40.0);
    vec3 warm = mix(vec3(1.0, 0.46, 0.14), vec3(1.0, 0.90, 0.70), smoothstep(100.0, 1700.0, m));
    vec3 lc = mix(ec * (pulse + sweep * 1.6 + scan * 1.2), warm * (0.55 + 0.3 * pulse + 0.9 * sweep + 0.6 * scan), lit) + vec3(1.0, 0.80, 0.55) * flash * 3.0;
    vec3 lines = lc * L * (1.0 - inGap) * mix(mix(0.22, 1.0, pen) * mix(emW, 1.0, pen), 1.0, 1.0 - mo) * uLineK;
    lines += COLD * (L + 0.1) * endGlow * 0.9 * uCut;
    lines += (ec + vec3(0.3)) * L * touch * 0.5 * (1.0 - 0.7 * lit) + mix(COLD, vec3(1.0, 0.8, 0.5), lit) * L * max(vRip, 0.0) * 0.7 * nearK;
    float thread = (1.0 - smoothstep(0.045, 0.055, ad)) * smoothstep(0.30, 0.5, abs(fract(xz.x * 70.0 + sign(dz) * 0.25) - 0.5) * 2.0 * (0.4 + 0.6 * ad / 0.05));
    lines += AKA * 0.9 * nearK * smoothstep(0.35, 0.8, st) * ib * (thread + exp(-ad * ad / 0.00002)) * (1.0 - smoothstep(0.1, 0.4, uD)) * uCut;
    vec3 colB = mix(vec3(0.003, 0.006, 0.016), vec3(0.030, 0.030, 0.060), uDawn) + lines;
    // 夜明けの世界：山肌の上に金の等高線が重なる。夜の A では、近くの線だけが淡く見える
    float aK = uGoldA * (0.55 + 0.45 * exp(-dist * 0.35)) + (1.0 - uGoldA) * 0.13 * exp(-dist * 1.6) * (1.0 - smoothstep(0.5, 1.5, fwidth(f1)));
    colA += warm * pen * uGoldA * smoothstep(2.5, 9.0, dist) * 0.55 * (0.7 + 0.3 * pulse);
    colA += lines * aK + (COLD * 0.5 + AKA * 1.4 * (l1 + 0.25)) * touch * 0.45 * (1.0 - 0.8 * uDawn) * (1.0 - uGoldA);
    col = mix(colA, colB, uB);
    col = mix(landFlat(1.0, 0.004), col, em * (1.0 - (1.0 - pen) * smoothstep(2.0, 6.0, dist) * (1.0 - uB) * (1.0 - uJP)));
  } else {
    col = seaC(xz, V, dist);
    float lb = lineOf(f1, 1.1), coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.8, abs(m));
    vec3 bl = mix(vec3(0.02, 0.07, 0.22), vec3(0.5, 0.3, 0.2), uDawn * 0.6) * lb * (0.5 + 0.4 * sin(m * 0.004 + uTime * 0.8)) + mix(vec3(0.25, 0.7, 1.0), vec3(1.0, 0.7, 0.4), lit) * coast * 0.9 * mo;
    bl += vec3(0.1, 0.3, 0.6) * lb * touch + vec3(0.2, 0.5, 0.9) * lb * max(vRip, 0.0) * 1.5;
    col += (bl + vec3(0.42, 0.62, 1.0) * (lb * 0.55 + lineOf(f1 / 5.0, 2.1)) * (1.0 - mo) * 0.8) * uB * mix(em, emW * emW, mo) * uLineK * (1.0 - uJP) * mix(1.0, exp(-dist * 0.16), mo);
    col += COLD * wl * exp(-ad * 1.6) * 0.25 * (1.0 - uB);
  }
  // 一本の線（上から見た幕）。画面上で細すぎないよう、太さに下限を置く。波が出ると暁色に変わってほどける
  float px = fwidth(dz), cw = max(0.0045, px * 1.3);
  float alive = uCut * (1.0 - smoothstep(0.08, 0.32, uD));
  float core = exp(-ad * ad / (cw * cw)), halo = exp(-ad / max(0.02, px * 5.0));
  float run = 0.75 + 0.25 * sin(xz.x * 46.0 - uTime * 7.0);
  vec3 sc = mix(COLD, AKA * 1.3, clamp(max(smoothstep(0.35, 0.8, st), uD * 6.0), 0.0, 1.0));
  col += sc * (core * 1.25 * run + halo * 0.08) * inB(xz.x) * smoothstep(-200.0, 0.0, m) * alive * mix(0.45, 1.0, nearK);
  col += vec3(1.0, 0.8, 0.55) * exp(-abs(arrive + jit * 0.45) * 9.0) * step(0.0005, uD) * 0.45 * (m > 0.0 ? 1.0 : 0.25) * max(uB, 0.4);
  col += saiRings(xz);
  // 白磁に墨：灯から広がる円の内側では、同じ地形を墨の線と濃淡で描く
  float mk = inkMask();
  if (mk > 0.001) {
    vec3 ink;
    if (m > 0.0) { float lam = clamp(dot(n, normalize(vec3(-0.5, 0.6, 0.6))), 0.0, 1.0); float wash = (1.0 - lam) * smoothstep(0.0, 0.35, 1.0 - n.y) * 0.5; ink = mix(PORC, SUMI, clamp(wash + (l1 * 0.40 + l5 * 0.75) * mix(0.55, 1.0, max(pen, uJP)), 0.0, 0.93) * em); }
    else { float coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.6, abs(m)); ink = mix(PORC * vec3(0.955, 0.975, 0.99), SUMI, coast * 0.75 * em); }
    col = mix(col, mix(ink, PORC, smoothstep(5.0, 22.0, dist) * 0.7), mk);
  }
  o = vec4(col, dist);
}`,le=k+A+`in vec2 vUv; out vec4 o;
uniform sampler2D tScene; uniform vec3 uRight, uUp, uFwd; uniform vec2 uTanAsp; uniform float uSteps, uFar, uSegK, uSoft; float gT = 0.0; uniform vec4 uSeg; uniform vec3 uSaiS;
float cloud(vec3 p){
  float yn = (p.y - uC0) / (uC1 - uC0); if (yn < 0.0 || yn > 1.0) return 0.0;
  float prof = smoothstep(0.0, 0.18, yn) * smoothstep(1.0, 0.45, yn);
  vec3 q = vec3(p.x, p.y * 4.0 / (1.0 + 6.0 * (uC1 - 0.044)), p.z) * 0.42 + vec3(0.012, 0.0, 0.035) * uTime;
  float far = smoothstep(2.5, 9.0, gT), sm = max(uSoft, uBillow), w3 = 0.14 * (1.0 - far) * (1.0 - sm), w2 = 0.30 * (1.0 - 0.75 * uSoft) * (1.0 - 0.45 * uBillow * smoothstep(0.3, 2.5, gT));
  // 遠くの雲は大きな塊にまとめる（細かい粒のままだと、高い所から砂地に見える）
  float f2 = smoothstep(1.2, 6.5, gT), wl = 0.62 * f2, w1 = mix(0.56, 0.36, f2); w2 *= 1.0 - 0.8 * f2;
  float n = (texture(uN, q).r * w1 + texture(uN, q * 2.7 + 0.31).r * w2 + (w3 > 0.003 ? texture(uN, q * 6.9 - vec3(0.0, 0.0, 0.02) * uTime).r * w3 : 0.0) + (wl > 0.003 ? texture(uN, vec3(q.x, q.y * 0.4, q.z) * 0.21 + 0.37).r * wl : 0.0)) / (w1 + w2 + w3 + wl);
  float d = smoothstep(uCov, uCov + 0.22 - 0.10 * uBillow + 0.30 * uSoft, n * (0.55 + 0.6 * prof) - uBillow * 0.5 * yn);
  for (int i = 0; i < 4; i++) { vec2 dd = p.xz - uTouch[i].xy; d *= 1.0 - uTouch[i].z * exp(-dot(dd, dd) / 0.012) * exp(-max(uTime - uTouch[i].w, 0.0) * 0.8); }
  if (uMist > 0.002) d *= mix(1.0, smoothstep(0.10, 0.55, textureLod(uH, uvOf(p.xz), 5.0).g) * inMap(p.xz), min(1.0, uMist * 1.6)); // 霧は半島の地表から立つ
  return d * prof * (1.0 - smoothstep(14.0, 26.0, gT));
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
  vec4 sc = texture(tScene, vUv); float dist = sc.a; bool sky = dist > 900.0; vec3 col = sc.rgb; vec3 inkBase = sc.rgb;
  if (sky) {
    float tg = rd.y < -0.0004 ? -ro.y / rd.y : -1.0;
    if (tg > 0.0 && tg < 600.0) { // 標高データの外：平らな海と陸
      vec2 xz = ro.xz + rd.xz * tg; float lw = landWide(xz), fwl = fwidth(lw);
      col = mix(seaC(xz, -rd, tg), landFlat(lw, fwl), smoothstep(0.42, 0.58, lw)) + saiRings(xz);
      inkBase = mix(mix(PORC * vec3(0.955, 0.975, 0.99), PORC * 0.975, smoothstep(0.42, 0.58, lw)), SUMI, (1.0 - smoothstep(0.0, max(fwl, 0.004) * 1.6, abs(lw - 0.5))) * 0.6); inkBase = mix(inkBase, PORC, smoothstep(5.0, 22.0, tg) * 0.7);
      dist = tg; sky = false;
    } else { col = skyC(rd) + stars(rd); inkBase = PORC; }
  }
  // 距離の霞（B の見え方では弱い）
  if (!sky) { vec3 hz = skyC(normalize(vec3(rd.x, 0.03, rd.z))); float fg = 1.0 - exp(-dist * mix(0.20, 0.28, uDawn) * mix(1.0, 0.16, uB) * mix(1.0, 0.45, smoothstep(1.0, 3.0, ro.y)) * uHazeK); col = mix(col, hz * mix(0.7, 0.8, uDawn), fg * fg * 0.95 + fg * 0.05);
    // 広域の陸の画像の端（まっすぐな境目）は、霞の中へ沈める
    vec2 wp = ro.xz + rd.xz * dist; float we = max(max(smoothstep(6.5, 11.0, wp.y), smoothstep(-7.5, -11.0, wp.y)), max(smoothstep(-7.5, -11.5, wp.x), smoothstep(12.5, 15.5, wp.x))); col = mix(col, hz * mix(0.7, 0.8, uDawn), we); }
  // 幕との交点
  float tc = -1.0; if (uWall > 0.002) { float t = (borderZ(ro.x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); for (int i = 0; i < 4; i++) { float x = ro.x + rd.x * t; t = (borderZ(x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); } vec3 pc = ro + rd * t; if (t > 0.0 && pc.y > 0.0 && pc.y < WALL_H * 1.5 * uRise && pc.x > WX0 && pc.x < WX1) tc = t; }
  float jit = hash21(gl_FragCoord.xy + fract(uTime) * 61.0);
  float tA = (uC0 - ro.y) / rd.y, tB = (uC1 - ro.y) / rd.y; float t0 = max(0.0, min(tA, tB)), t1 = min(min(dist, uFar), max(tA, tB));
  vec3 acc = vec3(0.0); float T = 1.0; bool wallDone = tc < 0.0 || tc > dist;
  vec3 wallC = vec3(0.0); float wallA = 0.0;
  if (!wallDone) {
    vec3 pc = ro + rd * tc; float y = pc.y, xe = wallX(pc.x);
    // 拭った穴：なぞった速さで幅が変わる不揃いな裂け目。縁だけが暁色に光り、向こうがそのまま見える
    vec2 tuv = vec2((pc.x - WX0) / (WX1 - WX0), y / WALL_H); float wp = texture(uTrail, tuv).r;
    float rag = texture(uN, vec3(pc.x * 5.5, y * 9.0, 0.63)).r * 0.6 + texture(uN, vec3(pc.x * 17.0, y * 27.0, 0.21)).r * 0.4;
    float tear = wp * 1.25 + (rag - 0.5) * 1.15 * smoothstep(0.02, 0.2, wp);
    float hole = smoothstep(0.43, 0.47, tear), rim = smoothstep(0.37, 0.43, tear) * (1.0 - smoothstep(0.44, 0.48, tear));
    float yr = y / (WALL_H * 1.5 * max(uRise, 0.01));
    float xw = pc.x + 0.012 * sin(y * 9.0 - uTime * 0.7) + 0.006 * sin(y * 23.0 + uTime * 1.1);
    float rayH = texture(uN, vec3(xw * 1.1, 0.37, -uTime * 0.012)).r; yr /= 0.5 + 0.7 * rayH;
    float base = (exp(-y * 9.0) * 0.5 + 0.30) * smoothstep(1.0, 0.2, yr);
    float ray = texture(uN, vec3(xw * 1.1, 0.37, y * 0.02 - uTime * 0.012)).r; ray = smoothstep(0.25, 0.85, ray);
    float fine = texture(uN, vec3(xw * 6.5, 0.71, y * 0.05 - uTime * 0.05)).r, thread = texture(uN, vec3(xw * 31.0, 0.13, y * 0.11 - uTime * 0.16)).r;
    float pat = 0.25 + 1.1 * ray + 0.7 * fine * fine + 0.5 * pow(thread, 3.0);
    float alive = xe * (1.0 - hole) * uWall;
    wallC = COLD * base * pat * alive * 1.5 + AKA * vec3(1.3, 1.0, 0.8) * rim * 1.7 * xe * uWall * smoothstep(1.2, 0.6, yr);
    wallA = clamp(alive * (0.30 + 0.70 * exp(-y * 5.0)) * smoothstep(1.0, 0.5, yr) * 0.94, 0.0, 1.0);
    wallC *= smoothstep(0.0, 0.03, tc) * mix(0.6, 1.0, smoothstep(0.0, 0.45, tc));
  }
  if (!wallDone && tc <= t0) { acc += T * wallC; T *= 1.0 - wallA; wallDone = true; }
  if (t1 > t0) {
    float thick = uC1 - uC0;
    float n = clamp(ceil((t1 - t0) / (thick * mix(0.22, 0.07, max(uBillow, uSoft)))), mix(8.0, 16.0, max(uBillow, uSoft)), uSteps), dt = (t1 - t0) / n; vec3 L = normalize(mix(uMoon, uSun, uDawn)); float fs = max(dot(rd, L), 0.0);
    for (float i = 0.0; i < n; i++) {
      float t = t0 + (i + jit) * dt; if (!wallDone && t > tc) { acc += T * wallC; T *= 1.0 - wallA; wallDone = true; }
      vec3 p = ro + rd * t; gT = t; float d = cloud(p); float yn = (p.y - uC0) / thick;
      // 雲の濃淡の等しい所が光る縞になる
      if (d > 0.002) {
        float dl = cloud(p + L * mix(min(0.010 + thick * 0.06, 0.12), min(0.03 + thick * 0.35, 0.16), smoothstep(1.2, 6.5, t)));
        float lit = exp(-dl * 3.2); { float rel = max(uBillow, uSoft) * smoothstep(0.6, 3.0, t); lit = mix(lit, 0.10 + 0.95 * clamp(0.42 + (d - dl) * 2.2 + 0.25 * yn, 0.0, 1.0), rel); } // 遠くの雲は、光の向きの濃さの差で凹凸を出す
        vec3 nightC = (vec3(0.010, 0.017, 0.038) * (0.2 + 2.4 * lit) * (0.3 + 1.0 * yn) + vec3(0.050, 0.068, 0.110) * lit * lit * yn) * uMoonK + vec3(0.12, 0.15, 0.22) * pow(fs, 6.0) * lit * uMoonK;
        vec3 dayC = vec3(1.25, 0.66, 0.36) * lit * (0.25 + yn) + vec3(0.10, 0.14, 0.27) * (0.4 + 0.6 * yn);
        vec3 c = mix(nightC, dayC, uDawn);
        // 金の等高線から立つ霧：下から金色に照らされる
        if (uMist > 0.002) { float pg = texture(uH, uvOf(p.xz)).g * inMap(p.xz); c = mix(c, vec3(1.0, 0.55, 0.20) * (0.10 + 0.9 * lit) * (1.2 - 0.6 * yn) * mix(0.30, 1.25, pg) + vec3(0.06, 0.06, 0.13), uMist); }
        float dw = p.z - borderZ(p.x); c += COLD * uWall * wallX(p.x) * (exp(-abs(dw) * 3.5) * 0.8 + exp(-abs(dw) * 0.8) * mix(0.22, 0.6, uBillow)) * (0.4 + 0.9 * lit) * mix(1.0, 1.5 - 1.1 * yn, uBillow) / (1.0 + 3.0 * (thick - 0.038)); // 幕の光が雲を内側から照らす
        c += AKA * touchAt(p.xz, 0.03) * 0.3 * (1.0 - 0.9 * uDawn);
        c += COLD * max(uWall * smoothstep(1.0, 0.4, uRise), uCut) * inB(p.x) * exp(-abs(dw) * 45.0) * 1.6; // 上から見た幕＝雲の上の一本の線
        // 雲の濃淡の等しい所が光る線になる（雲の面に乗る。雲が薄れると、同じ線が地表に残る）
        if (uStripe > 0.002) { float mm = textureLod(uH, uvOf(p.xz), 1.0).r; float cf = mix(cfield(p.xz), mm > 0.0 ? mm / 100.0 : mm / 250.0, uMorph), fr = abs(fract(cf - 0.5) - 0.5), fr5 = abs(fract(cf / 5.0 - 0.5) - 0.5) * 5.0; float wd = 0.010 + 0.011 * t; c += vec3(0.42, 0.62, 1.0) * (smoothstep(wd, 0.0, fr) * 0.75 + smoothstep(wd * 1.7, 0.0, fr5) * 1.3) * uStripe * 1.25 * (1.0 - 0.85 * uMorph) * (1.0 - smoothstep(9.0, 16.0, t)); }
        float a = 1.0 - exp(-d * dt * 55.0 / (1.0 + 9.0 * thick * (1.0 - uBillow))); acc += T * a * c; T *= 1.0 - a; if (T < 0.02) break;
      }
    }
  }
  if (!wallDone) { acc += T * wallC; T *= 1.0 - wallA; }
  col = acc + col * T;
  // 埼玉の灯と、触れた所から灯へつながる光
  vec2 asp = vec2(uTanAsp.y, 1.0);
  { vec2 d = (vUv - uSaiS.xy) * asp; float r2 = dot(d, d); col += vec3(1.0, 0.74, 0.42) * uSaiS.z * (exp(-r2 / 0.00006) * 5.0 + exp(-r2 / 0.004) * 0.5 + 0.02 / (r2 * 60.0 + 0.02) * 0.4) * (0.8 + 0.2 * sin(uTime * 2.1)); }
  if (uSegK > 0.002 && uLift < 0.5) { vec2 a = uSeg.xy * asp, b = uSeg.zw * asp, q = vUv * asp; float h = clamp(dot(q - a, b - a) / max(dot(b - a, b - a), 1e-6), 0.0, 1.0); float ds = length(q - a - (b - a) * h); col += vec3(1.0, 0.78, 0.48) * uSegK * (exp(-ds * ds / 0.000004) * 2.5 + exp(-ds * ds / 0.0002) * 0.35) * (0.6 + 0.4 * sin(h * 40.0 - uTime * 6.0)); }
  { float mk = inkMask(); if (mk > 0.001) { vec3 ink = inkBase; vec2 d = (vUv - uSaiS.xy) * asp; float r = length(d); ink = mix(ink, vec3(0.80, 0.21, 0.07), smoothstep(0.011, 0.008, r) * step(0.01, uSaiS.z)); ink = mix(ink, SUMI, (1.0 - smoothstep(0.0, 0.0022, abs(r - 0.034))) * 0.45 * step(0.01, uSaiS.z)); col = mix(col, ink, mk); } }
  o = vec4(col, dist);
}`,ue=`precision highp float; in vec4 vC; in float vDist; out vec4 o; uniform sampler2D tScene; uniform vec2 uRes; uniform float uPtK;
void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); a *= a; float sd = texture(tScene, gl_FragCoord.xy / uRes).a; if (vDist > sd + 0.02) discard; o = vec4(vC.rgb * a * vC.a * uPtK, 1.0); }`,de=k+`in vec4 aSeed; uniform mat4 uVP; uniform float uSparkK; out vec4 vC; out float vDist;
void main(){
  vec2 xz = vec2(mix(-2.6, 2.6, aSeed.x), mix(-5.0, 4.4, aSeed.y)); vec2 rh = textureLod(uH, uvOf(xz), 0.0).rg; float m = rh.x;
  float dz = xz.y - borderZ(xz.x); float arrive = uD * 7.4 - length(vec2((xz.x - uSeedX) * 0.75, dz)) - aSeed.z * 0.3;
  float age = max(arrive, 0.0) * 0.55; float cyc = fract(aSeed.w + uTime * 0.05 * (0.5 + aSeed.z));
  float born = step(0.0, arrive) * step(0.0005, uD) * step(0.5, m) * step(0.5, rh.y);
  float up = age * (0.25 + 0.5 * aSeed.w) + cyc * 0.25 * smoothstep(0.3, 1.2, age);
  vec3 p = vec3(xz.x + sin(uTime * 0.7 + aSeed.w * 40.0) * 0.02 * up, max(m, 0.0) * HS * uYS + up, xz.y + cos(uTime * 0.6 + aSeed.z * 40.0) * 0.02 * up);
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  float fade = born * smoothstep(1.6, 0.2, up) * smoothstep(0.0, 0.02, up) * uSparkK;
  gl_PointSize = clamp((1.5 + 3.5 * aSeed.z) * uRes.y / 900.0 / max(vDist, 0.1) * 1.6, 1.2, 16.0);
  vC = vec4(mix(vec3(1.0, 0.6, 0.25), vec3(1.0, 0.92, 0.75), aSeed.w) * 2.0, fade);
  if (fade < 0.002) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,et=k+`in vec4 aSeed; uniform mat4 uVP; uniform sampler2D uPath; uniform float uSWall, uGate, uRow, uKind; out vec4 vC; out float vDist;
void main(){
  float dir = aSeed.w < 0.5 ? 1.0 : -1.0; if (uKind > 0.5) dir = 1.0;
  float s = fract(aSeed.x + dir * uTime * (0.012 + aSeed.z * 0.016) * (1.0 + uKind));
  float sClosed = aSeed.w < 0.5 ? s * uSWall : uSWall + (1.0 - s) * (1.0 - uSWall); float sv = mix(sClosed, s, max(uGate, uKind));
  float near = (1.0 - smoothstep(0.0, 0.035, abs(sv - uSWall))) * (1.0 - uKind);
  vec2 xz = texture(uPath, vec2(sv, uRow)).xy; vec2 t2 = texture(uPath, vec2(sv + 0.004, uRow)).xy - xz; vec2 nr = normalize(vec2(-t2.y, t2.x) + 1e-6);
  float lat = aSeed.y - 0.5; xz += nr * lat * abs(lat) * 4.0 * (0.010 + 0.03 * near * (1.0 - uGate)) * (1.0 - 0.6 * uKind);
  vec3 p = vec3(xz.x, hOf(xz) + 0.0035 * uYS + 0.006 * near * (1.0 - uGate) * aSeed.z, xz.y);
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  float tw = 0.6 + 0.4 * sin(uTime * 4.0 + aSeed.x * 200.0);
  gl_PointSize = clamp((1.6 + 3.0 * aSeed.z) * uRes.y / 900.0 / max(vDist, 0.04) * mix(0.3, 1.3, smoothstep(0.5, 3.0, vDist)), 1.5, 20.0);
  vec3 c = mix(mix(vec3(1.0, 0.62, 0.26), vec3(1.0, 0.86, 0.6), aSeed.z), vec3(0.55, 0.85, 1.0), uKind * (1.0 - uGoldA) * (1.0 - smoothstep(0.2, 0.6, uD)));
  vC = vec4(c * (1.5 + 2.5 * near * (1.0 - uGate) + 1.2 * uGate) * tw * mix(1.0, 0.45, smoothstep(1.0, 6.0, vDist)) * mix(1.0, 0.3, uKind), 1.0);
}`,tt=k+`in vec4 aSeed; uniform mat4 uVP; uniform vec3 uArcTo; uniform float uArcK; out vec4 vC; out float vDist;
void main(){
  float mover = step(0.72, aSeed.y); float dir = aSeed.w < 0.5 ? 1.0 : -1.0;
  float s = mix(aSeed.x, fract(aSeed.x + dir * uTime * (0.035 + 0.03 * aSeed.z)), mover);
  vec3 p = mix(uSai, uArcTo, s); p.y += sin(s * 3.14159) * 1.15 + 0.01; p += (hash33(aSeed.xyz * 71.0) - 0.5) * 0.012 * mover;
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  gl_PointSize = clamp(mix(1.3, 2.2 + 2.6 * aSeed.z, mover) * uRes.y / 900.0 * (0.6 + 1.2 / max(vDist, 0.5)), 1.2, 9.0);
  vC = vec4(mix(vec3(1.0, 0.66, 0.36) * 0.35, vec3(1.0, 0.80, 0.52) * 0.95, mover), uArcK * smoothstep(0.0, 0.04, s) * smoothstep(1.0, 0.96, s));
  if (uArcK < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;function nt(n){let r=n.w,i=n.h,a=n.el,o=new Float32Array(r*i);for(let e=0;e<r*i;e++)o[e]=n.maskAt(e)/255;let s=[];for(;;){let e=new Uint16Array(r*i*2);for(let t=0;t<r*i;t++)e[t*2]=p.toHalfFloat(a[t]),e[t*2+1]=p.toHalfFloat(o[t]);if(s.push({data:e,width:r,height:i}),r===1&&i===1)break;let t=Math.max(1,r>>1),n=Math.max(1,i>>1),c=new Float32Array(t*n),l=new Float32Array(t*n);for(let e=0;e<n;e++)for(let n=0;n<t;n++){let s=Math.min(r-1,n*2),u=Math.min(r-1,n*2+1),d=Math.min(i-1,e*2)*r,f=Math.min(i-1,e*2+1)*r;c[e*t+n]=(a[d+s]+a[d+u]+a[f+s]+a[f+u])/4,l[e*t+n]=(o[d+s]+o[d+u]+o[f+s]+o[f+u])/4}a=c,o=l,r=t,i=n}let c=new D(s[0].data,n.w,n.h,e,u);return c.mipmaps=s,c.colorSpace=``,c.generateMipmaps=!1,c.minFilter=T,c.magFilter=t,c.wrapS=c.wrapT=w,c.needsUpdate=!0,c}async function rt(e){let n=await createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),r=new OffscreenCanvas(n.width,n.height).getContext(`2d`);r.drawImage(n,0,0);let i=r.getImageData(0,0,n.width,n.height).data,a=new Uint8Array(n.width*n.height);for(let e=0;e<a.length;e++)a[e]=i[e*4];let o=new D(a,n.width,n.height,te,l);return o.minFilter=o.magFilter=t,o.wrapS=o.wrapT=w,o.needsUpdate=!0,o}function it(e,t,n,r,i,a){let o=new Float32Array(e),s=Math.round(e*a),c=e-s,l=r-t,u=n-i,d=Math.round(c*l/(l+u));for(let a=0;a<e;a++)o[a]=a<d?C(t,r,a/d):a<d+s?C(r,i,(a-d)/s):C(i,n,(a-d-s)/Math.max(1,e-1-d-s));return o}async function at(e,u,p){let{renderer:b,terrain:T,mobile:k}=e,A=new c(60,1,.005,80),at=new d,ot=await rt(u),j=new Uint8Array(24576),M=new D(j,256,96,te,l);M.minFilter=M.magFilter=t,M.wrapS=M.wrapT=w,M.needsUpdate=!0;let N=h.border,P=new Uint8Array(256),F=new D(P,256,1,te,l);F.minFilter=F.magFilter=t,F.wrapS=F.wrapT=w,F.needsUpdate=!0;let I=y(h.ridge),st=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=I.at(t/1e3),i=Math.abs(r-x(n));i<e&&(e=i,st=t/1e3)}}let ct=I.at(st)[0],lt=new i(-.18,.05,x(-.18)),ut=new i(ct,T.height(ct,x(ct))+.02,x(ct)),L={uH:{value:nt(T)},uHSize:{value:new r(T.w,T.h)},uMap:{value:new a(-4.75*S,-5.5,9.5*S,11)},uJP:{value:0},uBillow:{value:0},uLift:{value:0},uLC:{value:e.post.liftCenter},uBorder:{value:e.border},uBX:{value:new r(N.x0,N.x1)},uN:{value:e.noise},uTrail:{value:M},uStitch:{value:F},uLand:{value:ot},uCam:{value:new i},uSun:{value:new i(.9,.1,-.4).normalize()},uMoon:{value:new i(.52,.4,-.75).normalize()},uSai:{value:O},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:-.18},uYS:{value:1},uB:{value:0},uMorph:{value:0},uGoldA:{value:0},uWall:{value:1},uRise:{value:1},uC0:{value:.006},uC1:{value:.05},uCov:{value:.3},uStripe:{value:0},uMist:{value:0},uMoonK:{value:1},uCut:{value:0},uSaiK:{value:0},uLineK:{value:1},uHazeK:{value:1},uTouch:{value:Array.from({length:4},()=>new a(0,0,0,-99))},uVP:{value:at},uRes:{value:new r(1,1)},tScene:{value:null},uPtK:{value:1}},R=k?600:1200,z=k?740:1460,dt=it(R,-4.75*S,4.75*S,-2.2,2.2,.72),en=it(z,-5.5,5.5,-4.7,4.3,.84),B=new Float32Array(R*z*2),tn=0;for(let e=0;e<z;e++)for(let t=0;t<R;t++)B[tn++]=dt[t],B[tn++]=en[e];let nn=new g(B,2),rn=new s({glslVersion:E,vertexShader:se,fragmentShader:ce,uniforms:L}),an=new o,on=(k?[1,2,4]:[1,3,6]).map(e=>{let t=[],r=[];for(let n=0;n<R-1;n+=e)t.push(n);t.push(R-1);for(let t=0;t<z-1;t+=e)r.push(t);r.push(z-1);let i=new Uint32Array((t.length-1)*(r.length-1)*6),a=0;for(let e=0;e<r.length-1;e++)for(let n=0;n<t.length-1;n++){let o=r[e]*R+t[n],s=r[e]*R+t[n+1],c=r[e+1]*R+t[n],l=r[e+1]*R+t[n+1];i[a++]=o,i[a++]=c,i[a++]=s,i[a++]=s,i[a++]=c,i[a++]=l}let o=new f;o.setAttribute(`aXZ`,nn),o.setIndex(new g(i,1));let s=new n(o,rn);return s.frustumCulled=!1,an.add(s),s}),V=null;if(p){let e=await ee(p.replace(`terrain-jp.png`,k?`terrain-jp-60s.png`:`terrain-jp.png`)),t=k?300:560,i=k?340:640,o=new Float32Array(t*i*2),c=new Uint32Array((t-1)*(i-1)*6),l=0,u=3.75*S,d=14.25*S,m=4.72*S;for(let e=0;e<i;e++)for(let n=0;n<t;n++)o[l++]=C(m,d,n/(t-1)),o[l++]=C(-4,8,e/(i-1));l=0;for(let e=0;e<i-1;e++)for(let n=0;n<t-1;n++){let r=e*t+n;c[l++]=r,c[l++]=r+t,c[l++]=r+1,c[l++]=r+1,c[l++]=r+t,c[l++]=r+t+1}let h=new f;h.setAttribute(`aXZ`,new g(o,2)),h.setIndex(new g(c,1)),V=new n(h,new s({glslVersion:E,vertexShader:se,fragmentShader:ce,uniforms:{...L,uH:{value:nt(e)},uHSize:{value:new r(e.w,e.h)},uMap:{value:new a(u,-4,d-u,12)},uJP:{value:1}}})),V.frustumCulled=!1,an.add(V)}let H={uRight:{value:new i},uUp:{value:new i},uFwd:{value:new i},uTanAsp:{value:new r},uSteps:{value:Number(new URLSearchParams(location.search).get(`steps`))||(k?20:40)},uFar:{value:9},uSeg:{value:new a},uSegK:{value:0},uSaiS:{value:new i},uSoft:{value:0}},sn=new v(le,{...L,...H}),cn=(e,t)=>{let n=new Float32Array(e*4),r=t;for(let e=0;e<n.length;e++)r=r*1664525+0x3c6ef35f>>>0,n[e]=r/4294967296;let i=new f;return i.setAttribute(`aSeed`,new g(n,4)),i.setDrawRange(0,e),i},U=(e,t,n,r=987654321)=>{let i=new ne(cn(e,r),new s({glslVersion:E,vertexShader:t,fragmentShader:ue,uniforms:{...L,...n},blending:2,depthTest:!1,depthWrite:!1,transparent:!0}));return i.frustumCulled=!1,i},ln={uSparkK:{value:0}},un={uPath:{value:I.tex},uSWall:{value:st},uGate:{value:0},uRow:{value:.5},uKind:{value:0}},dn={uArcTo:{value:ut},uArcK:{value:0}},er=k?1e5:2e5,tr=k?12e3:3e4,nr=U(er,de,ln,24681357),rr=U(tr,et,un),ir=U(k?2600:6e3,tt,dn,1357911),ar=new o;ar.add(nr,rr,ir);for(let e of h.rivers){let t=y(e,256);ar.add(U(k?1500:4e3,et,{uPath:{value:t.tex},uSWall:{value:2},uGate:{value:1},uRow:{value:.5},uKind:{value:1}},55511+e.length))}let or=[[-.5,5.3],[-.3,4],[-.05,2.9],[.4,2.1],[.72,1.35],[.5,.75],[.05,.32],[-.18,x(-.18)],[-.2,-.85],[-.02,-1.7],[.25,-2.7]],sr=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i),cr=new Float32Array(500),lr=new Float32Array(500),ur=new Float32Array(500);for(let e=0;e<500;e++){let t=e/499*(or.length-1),n=Math.min(or.length-2,Math.floor(t)),r=t-n,i=e=>or[Math.max(0,Math.min(or.length-1,e))];cr[e]=sr(i(n-1)[0],i(n)[0],i(n+1)[0],i(n+2)[0],r),lr[e]=sr(i(n-1)[1],i(n)[1],i(n+1)[1],i(n+2)[1],r)}for(let e=0;e<500;e++){let t=0;for(let n=-6;n<=14;n++){let r=Math.max(0,Math.min(499,e+n));for(let e of[-.03,0,.03])t=Math.max(t,T.height(cr[r]+e,lr[r]),T.height(cr[r],lr[r]+e))}ur[e]=t+.058}for(let e=0;e<14;e++){let e=ur.slice();for(let t=1;t<499;t++)ur[t]=Math.max(e[t]*.5+(e[t-1]+e[t+1])*.25,e[t]-.004)}let dr=(e,t)=>{let n=m(e)*499,r=Math.min(498,Math.floor(n)),i=n-r;return t.set(C(cr[r],cr[r+1],i),C(ur[r],ur[r+1],i),C(lr[r],lr[r+1],i))},ei=re(2,2,!0),W=new i,G=new i,ti=new i,ni=new i,ri=new i,ii=new i,K=new i,q=new i,ai=new i,J=new i,oi=new i,si=new i,Y=new r,X=new r,ci=new a,li=0,ui=0,di=-1,Z=0,ea=0,ta=0,na=-.18,ra=0,ia=-9,aa=!1,oa=0,Q=-1,sa=-99,ca=0,$=null,la=new URLSearchParams(location.search),ua=e.still||scrollY>40||la.has(`p`);function da(e,t){let n=Math.min(e,t)-.03,r=Math.max(e,t)+.03;for(let e=0;e<256;e++){let t=N.x0+(N.x1-N.x0)*e/255,i=Math.round(255*_(.03,0,Math.max(n-t,t-r,0)));i>P[e]&&(ta+=i-P[e],P[e]=i)}F.needsUpdate=!0}function eo(e,t,n){let r=(e-ae)/(oe-ae)*256,i=t/ie*96,a=n/(oe-ae)*256,o=n/ie*96*.9;for(let e=Math.max(0,Math.floor(i-o));e<=Math.min(95,Math.ceil(i+o));e++)for(let t=Math.max(0,Math.floor(r-a));t<=Math.min(255,Math.ceil(r+a));t++){let n=Math.hypot((t-r)/a,(e-i)/o),s=Math.round(255*_(1,.2,n)),c=e*256+t;s>j[c]&&(ea+=s-j[c],j[c]=s)}M.needsUpdate=!0,da(e-n*.6,e+n*.6)}if(la.has(`holes`)){for(let e=0;e<=20;e++)eo(C(-.42,-.2,e/20),.07+.05*Math.sin(e*.5),.03+.02*Math.sin(e*1.3)**2);for(let e=0;e<=12;e++)eo(C(0,.14,e/12),.11-.004*e,.028)}let to=(e,t)=>{ci.set(e.x,e.y,e.z,1).applyMatrix4(at);let n=Math.max(ci.w,1e-4);return t.set(ci.x/n*.5+.5,ci.y/n*.5+.5,ci.w)};return{resize(e,t){ei.dispose(),ei=re(e,t,!0),L.uRes.value.set(e,t)},render(t,n){di<0&&(di=t.t);let r=ua?99:t.t-di,i=t.p,a=t.portrait,o=1-(1-m(r/3.1))**3,s=(1-o)**1.6,c=_(.284,.372,i)*(1-_(.6,.69,i)),l=_(.74,.885,i),u=_(.9,1,i),d=_(.268,.3,i)*(1-_(.345,.395,i)),f=_(.585,.625,i)*(1-_(.655,.7,i)),p=d;_(.335,.38,i)*(1-_(.583,.612,i));let h=_(.3,.322,i)*(1-_(.615,.645,i)),ee=1+1.1*_(.3,.335,i)*(1-_(.615,.655,i)),g=_(.468,.62,i),v=_(.612,.645,i),te=_(.445,.53,i);Q<0||e.still?Q=te:Q+=Math.max(-t.dt*1.6,Math.min(t.dt*.42,te-Q)),Q>.004&&sa<-50&&(sa=t.t),Q<.002&&(sa=-99);let ne=e.still?0:Math.exp(-(((t.t-sa-.25)/.22)**2)),re=i<.25?C(0,.232,i/.25):C(.232,.273,_(.25,.288,i)),y=i<.45?C(0,.415,o)+re+.004*Math.sin(t.t*.23)*o:C(.6,.93,m((i-.585)/.3))+.003*Math.sin(t.t*.23);if(dr(y,W),dr(y+.055,G),W.y+=+s,G.y-=.045+s*.05,dr(y+.055+s*.5,K),G.x=K.x,G.z=K.z,i<.45){let e=_(.52,.68,y)*(1-_(.7,.78,y));G.y+=e*.11,W.y+=e*.015}else W.y+=.012,G.y+=.012;let S=_(.385,.455,i),w=_(.47,.575,i);oa+=t.dt*(.03+.04*S*(1-w))*(c>.01);let E=Math.max(1,.62/t.aspect),D=(a?.05:.22)+oa+S*1.7+w*.9,se=C(C(.78,.5,S),.27,w),ce=C(C(8.4*E,2.35*Math.min(E,1.5),S**.8),8.5*E,w*w*(3-2*w));ni.set(0,.1,-.35).lerp(lt,S*(1-w)),ti.set(ni.x+Math.sin(D)*Math.cos(se)*ce,ni.y+Math.sin(se)*ce,ni.z+Math.cos(D)*Math.cos(se)*ce),W.lerp(ti,c),G.lerp(ni,c);let le=a?4.4:3.5,ue=a?8.2:5,de=a?3.4:2.9,et=.968,tt=.249,nt=u*u*(3-2*u);ri.set(O.x+et*le*(1-.12*nt),ue*(1-.08*nt),O.z+tt*le*(1-.12*nt)),ii.set(O.x-et*de,0,O.z-tt*de),W.lerp(ri,l),G.lerp(ii,l),W.y+=Math.sin(Math.PI*l)*.8;let rt=C(C(a?84:62,a?46:38,c),a?62:50,l);li+=((t.pointer.has?t.pointer.x:0)*C(.1,.04,c)-li)*Math.min(1,t.dt*3),ui+=((t.pointer.has?t.pointer.y:0)*C(.05,.03,c)-ui)*Math.min(1,t.dt*3);let it=si.lengthSq()>0?W.distanceTo(si)/Math.max(t.dt,.001):0;si.copy(W),Z+=(it-Z)*Math.min(1,t.dt*6);let ot=(1-c)*(1-l),j=Math.min(1,Z*.6)*.004*ot;W.x+=Math.sin(t.t*31)*j,W.y+=Math.sin(t.t*37+1)*j,A.fov=rt,A.aspect=t.aspect,A.position.copy(W),A.up.set(0,1,0),A.lookAt(G),A.rotateY(-li),A.rotateX(ui),A.updateProjectionMatrix(),A.updateMatrixWorld(),at.multiplyMatrices(A.projectionMatrix,A.matrixWorldInverse);let M=A.matrixWorld.elements;ai.set(M[0],M[1],M[2]),J.set(M[4],M[5],M[6]),oi.set(-M[8],-M[9],-M[10]);let F=Math.tan(rt*Math.PI/360),I=ua?0:1-_(0,1.5,r),st=i<.45?C(.044,C(.4,.075,_(.33,.368,i)),_(.268,.3,i)):.044,ut=Math.min(Math.max(C(.044,1.02,I),st,C(.044,.42,f)),Math.max(.044,W.y-.055));L.uBillow.value=Math.max(I,_(.268,.3,i)*(1-_(.345,.375,i)),f),L.uC1.value=ut-g*.008*(1-p);let R=C(.36+g*.05+.34*_(.705,.775,i)-.3*f,C(.2,.1,p),Math.max(I,p));L.uCov.value=i>.33&&i<.45?C(.1,.82,m((i-.345)/.05)):i>=.45&&i<.65?C(.82,.36+g*.05,m((i-.583)/.062))-.3*f:R,L.uMoonK.value=2.2+2*I+1.6*d,L.uMist.value=f*.85,L.uStripe.value=_(.285,.31,i)*(1-_(.375,.402,i)),L.uPtK.value=(1-Math.max(I*.5,p)*.95)*(1-_(.915,.95,i)),L.uWall.value=1-_(.315,.352,i),L.uRise.value=(ua?1:C(.3,1,1-(1-_(1,2.9,r))**2))*(1-.75*_(.3,.35,i)),L.uB.value=h,L.uYS.value=ee,L.uMorph.value=i<.5?_(.335,.392,i):1,L.uGoldA.value=v,L.uCut.value=_(.31,.345,i)*(1-v),L.uDawn.value=g,L.uD.value=Q,L.uSeedX.value=na,L.uTime.value=t.t,L.uCam.value.copy(W),L.uLineK.value=1-.35*S*(1-w),L.uSun.value.set(.9,.05+.2*g+.05*Math.sin(t.t*.05)*v,-.42+.06*Math.sin(t.t*.037)*v).normalize(),L.uSaiK.value=_(.7,.8,i),L.uHazeK.value=1-.78*l,H.uSoft.value=l,H.uFar.value=C(9,60,Math.max(l,_(1.2,3,W.y))),ln.uSparkK.value=1-_(.6,.66,i),dn.uArcK.value=_(.76,.86,i);let z=t.pointer,dt=!1;if(z.has){if(q.copy(oi).addScaledVector(ai,z.x*F*t.aspect).addScaledVector(J,z.y*F).normalize(),z.moved&&L.uWall.value>.6&&i<.29){let e=(x(W.x)-W.z)/(Math.abs(q.z)>1e-4?q.z:1e-4);for(let t=0;t<5;t++)e=(x(W.x+q.x*e)-W.z)/(Math.abs(q.z)>1e-4?q.z:1e-4);let t=W.x+q.x*e,n=W.y+q.y*e;if(e>0&&e<3.2&&t>ae&&t<oe&&n>T.height(t,x(t))-.02&&n<ie){let r=C(.03,.085,m(e/2))*C(1.25,.55,m(z.speed*9))*(.45+.9*(.5+.5*Math.sin(t*41+Math.sin(n*67)*2.3))**1.6),i=Math.max(0,n);if($&&Math.hypot(t-$[0],i-$[1])<.6){let e=Math.ceil(Math.hypot(t-$[0],i-$[1])/(r*.5));for(let n=1;n<=e;n++)eo(C($[0],t,n/e),C($[1],i,n/e),r)}else eo(t,i,r);$=[t,i]}else $=null}let e=C(.03,.04*ee,h),n=q.y<-.001?(e-W.y)/q.y:-1;if(n>0&&n<60){if(X.set(W.x+q.x*n,W.z+q.z*n),dt=!0,(z.moved||t.t-ia>.3)&&t.t-ia>.11&&(c>.2||n<5)&&(ra=(ra+1)%4,ia=t.t,L.uTouch.value[ra].set(X.x,X.y,1,t.t)),z.moved&&aa&&h>.9&&i>.33&&Q<.3){let e=Y.y-x(Y.x),t=X.y-x(X.x);(e*t<=0||Math.abs(t)<.02)&&Math.max(X.x,Y.x)>N.x0-.03&&Math.min(X.x,Y.x)<N.x1+.03&&Y.distanceTo(X)<1.5&&da(Y.x,X.x)}z.moved&&(Y.copy(X),aa=!0)}else z.moved&&(aa=!1)}if(ta>300&&Q<.01){let e=0,t=0;for(let n=0;n<256;n++)e+=P[n]*n,t+=P[n];na=N.x0+e/Math.max(1,t)/255*(N.x1-N.x0)}let en=Math.round((ct-N.x0)/(N.x1-N.x0)*255);un.uGate.value+=(Math.max(_(.1,.5,Q),P[Math.max(0,Math.min(255,en))]/255*.9)-un.uGate.value)*Math.min(1,t.dt*1.5),to(O,K);let B=+(K.z>.05);H.uSaiS.value.set(K.x,K.y,L.uSaiK.value*B*C(.35,1,l)),ca+=((z.has&&dt&&l>.6&&u<.5&&B?1:0)-ca)*Math.min(1,t.dt*4),dt&&(q.set(X.x,0,X.y),to(q,J),H.uSeg.value.set(J.x,J.y,K.x,K.y)),H.uSegK.value=ca;let tn=_(.915,.985,i);e.post.lift=tn,e.post.liftInk=!0,L.uLift.value=tn,e.post.liftCenter.set(K.x+(z.has?z.x*.05:0),K.y+(z.has?z.y*.05:0));let nn=Math.min(2,e.quality);la.has(`steps`)||(H.uSteps.value=(k?[22,18,14]:[40,30,22])[nn]);let rn=[1,.55,.3][nn];nr.geometry.setDrawRange(0,Math.floor(er*rn)),rr.geometry.setDrawRange(0,Math.floor(tr*Math.max(rn,.5)));let cn=sn.mat.uniforms;cn.uRight.value.copy(ai),cn.uUp.value.copy(J.set(M[4],M[5],M[6])),cn.uFwd.value.copy(oi),cn.uTanAsp.value.set(F,t.aspect),b.setRenderTarget(ei),b.setClearColor(0,0),b.clear(!0,!0,!1);let U=b.getContext();U.clearBufferfv(U.COLOR,0,[0,0,0,1e3]);let ir=W.y>3||l>.3?2:+(W.y>.5);on.forEach((e,t)=>{e.visible=t===ir&&!la.has(`noterr`)}),V&&(V.visible=W.y>1.2||i>.6),b.render(an,A),L.tScene.value=ei.texture,sn.render(b,n),b.render(ar,A),e.post.blur=Math.min(.2,Z*.09*ot+.5*Z*.02*(1-ot))*(1-_(3.2,4.2,r)*.5)+.05*ne,e.post.aberration=(7e-4+.006*ne)/(1+6*e.post.blur)/(1+40*e.post.blur*(1-ne)),e.post.bloom=(.85+.25*Math.sin(Math.PI*m(Q))*(1-v))*(1-.35*S*(1-w)),e.post.exposure=(1-.35*_(.262,.285,i)*(1-_(.3,.325,i)))*C(1.15,.85,g)*(1+.5*s)*(1-.15*f)*(1-.22*Math.sin(Math.PI*m(Q))*(1-v))*(1-.15*S*(1-w))}}}export{at as t};