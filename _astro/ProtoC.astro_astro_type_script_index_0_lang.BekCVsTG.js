import{a as e,c as t,d as n,f as r,i,l as a,o,r as s,s as c,t as l,u}from"./core.CZytsLCp.js";import{A as d,C as f,D as p,E as m,O as h,S as g,T as _,b as v,c as y,d as b,g as ee,h as x,i as S,k as C,m as w,n as T,p as te,r as E,s as D,u as O,v as ne}from"./three.module.D7MYMk6u.js";var re=.36,k=u.border.x0-.45,ie=u.border.x1+.45,A=new C((139.65-127.75)*l,0,2.1400000000000006),j=`
precision highp float; precision highp sampler3D;
uniform sampler2D uH, uBorder, uLand, uTrail, uStitch; uniform sampler3D uN; uniform vec2 uBX, uHSize;
uniform vec3 uCam, uSun, uMoon, uSai;
uniform float uTime, uDawn, uD, uSeedX, uYS, uB, uMorph, uGoldA, uWall, uRise, uC0, uC1, uCov, uStripe, uMist, uMoonK, uCut, uSaiK, uLineK, uHazeK;
uniform vec4 uTouch[4];
const float COS = ${l.toFixed(6)}; const float HS = ${s.toExponential(6)};
const float WALL_H = ${re.toFixed(3)}; const float WX0 = ${k.toFixed(4)}; const float WX1 = ${ie.toFixed(4)};
const vec3 COLD = vec3(0.72, 0.86, 1.0); const vec3 AKA = vec3(1.0, 0.56, 0.24);
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y); }
float fbm2(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
vec2 uvOf(vec2 xz){ return vec2((xz.x / COS + 4.75) / 9.5, (xz.y + 5.5) / 11.0); }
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
  vec2 w = xz * 60.0; vec3 wn = normalize(vec3((vnoise(w + uTime * 0.6) - 0.5) * 0.28, 1.0, (vnoise(w.yx * 1.3 - uTime * 0.5) - 0.5) * 0.28)); wn = normalize(mix(wn, vec3(0.0, 1.0, 0.0), smoothstep(1.0, 7.0, dist)));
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
`,ae=j+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP; out float vRip;
void main(){ vRip = rippleOf(aXZ) * uB; float h = hOf(aXZ); vP = vec3(aXZ.x, h + vRip * 0.022 * (0.4 + step(0.0001, h)), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,oe=j+`in vec3 vP; in float vRip; out vec4 o;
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
    colA *= mix(0.55, 1.0, rh.y);
    // B の見え方：暗い面に光る等高線
    vec3 ec = mix(vec3(0.04, 0.20, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.0, 900.0, m)); ec = mix(ec, vec3(0.86, 0.96, 1.0), smoothstep(700.0, 2000.0, m));
    ec = mix(vec3(0.42, 0.62, 1.0), ec, mo);
    float pulse = 0.62 + 0.38 * sin(li * 1.7 + uTime * 1.6 + xz.x * 2.0 + xz.y * 1.3);
    float sweep = exp(-abs(fract(m / 2400.0 - uTime * 0.11) - 0.5) * 16.0), scan = exp(-abs(fract((xz.y + 5.0) / 3.3 + uTime * 0.07) - 0.5) * 40.0);
    vec3 warm = mix(vec3(1.0, 0.46, 0.14), vec3(1.0, 0.90, 0.70), smoothstep(100.0, 1700.0, m));
    vec3 lc = mix(ec * (pulse + sweep * 1.6 + scan * 1.2), warm * (0.55 + 0.3 * pulse + 0.9 * sweep + 0.6 * scan), lit) + vec3(1.0, 0.80, 0.55) * flash * 3.0;
    vec3 lines = lc * L * (1.0 - inGap) * mix(mix(0.22, 1.0, pen), 1.0, 1.0 - mo) * uLineK;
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
    col = mix(landFlat(1.0, 0.004), col, em * (1.0 - (1.0 - pen) * smoothstep(2.0, 6.0, dist) * (1.0 - uB)));
  } else {
    col = seaC(xz, V, dist);
    float lb = lineOf(f1, 1.1), coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.8, abs(m));
    vec3 bl = mix(vec3(0.02, 0.07, 0.22), vec3(0.5, 0.3, 0.2), uDawn * 0.6) * lb * (0.5 + 0.4 * sin(m * 0.004 + uTime * 0.8)) + mix(vec3(0.25, 0.7, 1.0), vec3(1.0, 0.7, 0.4), lit) * coast * 0.9 * mo;
    bl += vec3(0.1, 0.3, 0.6) * lb * touch + vec3(0.2, 0.5, 0.9) * lb * max(vRip, 0.0) * 1.5;
    col += (bl + vec3(0.42, 0.62, 1.0) * (lb * 0.55 + lineOf(f1 / 5.0, 2.1)) * (1.0 - mo) * 0.8) * uB * mix(em, emW, mo) * uLineK;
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
  o = vec4(col, dist);
}`,se=j+`in vec2 vUv; out vec4 o;
uniform sampler2D tScene; uniform vec3 uRight, uUp, uFwd; uniform vec2 uTanAsp; uniform float uSteps, uFar, uSegK, uSoft; float gT = 0.0; uniform vec4 uSeg; uniform vec3 uSaiS;
float cloud(vec3 p){
  float yn = (p.y - uC0) / (uC1 - uC0); if (yn < 0.0 || yn > 1.0) return 0.0;
  float prof = smoothstep(0.0, 0.18, yn) * smoothstep(1.0, 0.45, yn);
  vec3 q = vec3(p.x, p.y * 4.0 / (1.0 + 6.0 * (uC1 - 0.044)), p.z) * 0.42 + vec3(0.012, 0.0, 0.035) * uTime;
  float far = smoothstep(2.5, 9.0, gT), w3 = 0.14 * (1.0 - far), w2 = 0.30 * (1.0 - 0.6 * far * uSoft);
  float n = (texture(uN, q).r * 0.56 + texture(uN, q * 2.7 + 0.31).r * w2 + (w3 > 0.003 ? texture(uN, q * 6.9 - vec3(0.0, 0.0, 0.02) * uTime).r * w3 : 0.0)) / (0.56 + w2 + w3);
  float d = smoothstep(uCov, uCov + 0.22, n * (0.55 + 0.6 * prof));
  for (int i = 0; i < 4; i++) { vec2 dd = p.xz - uTouch[i].xy; d *= 1.0 - uTouch[i].z * exp(-dot(dd, dd) / 0.012) * exp(-max(uTime - uTouch[i].w, 0.0) * 0.8); }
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
  vec4 sc = texture(tScene, vUv); float dist = sc.a; bool sky = dist > 900.0; vec3 col = sc.rgb;
  if (sky) {
    float tg = rd.y < -0.0004 ? -ro.y / rd.y : -1.0;
    if (tg > 0.0 && tg < 600.0) { // 標高データの外：平らな海と陸
      vec2 xz = ro.xz + rd.xz * tg; float lw = landWide(xz), fwl = fwidth(lw);
      col = mix(seaC(xz, -rd, tg), landFlat(lw, fwl), smoothstep(0.42, 0.58, lw)) + saiRings(xz);
      dist = tg; sky = false;
    } else col = skyC(rd) + stars(rd);
  }
  // 距離の霞（B の見え方では弱い）
  if (!sky) { vec3 hz = skyC(normalize(vec3(rd.x, 0.03, rd.z))); float fg = 1.0 - exp(-dist * mix(0.20, 0.28, uDawn) * mix(1.0, 0.16, uB) * mix(1.0, 0.45, smoothstep(1.0, 3.0, ro.y)) * uHazeK); col = mix(col, hz * mix(0.7, 0.8, uDawn), fg * fg * 0.95 + fg * 0.05); }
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
    float n = clamp(ceil((t1 - t0) / (thick * 0.22)), 8.0, uSteps), dt = (t1 - t0) / n; vec3 L = normalize(mix(uMoon, uSun, uDawn)); float fs = max(dot(rd, L), 0.0);
    for (float i = 0.0; i < n; i++) {
      float t = t0 + (i + jit) * dt; if (!wallDone && t > tc) { acc += T * wallC; T *= 1.0 - wallA; wallDone = true; }
      vec3 p = ro + rd * t; gT = t; float d = cloud(p); float yn = (p.y - uC0) / thick;
      // 雲の濃淡の等しい所が光る縞になる
      if (d > 0.002) {
        float dl = cloud(p + L * min(0.010 + thick * 0.06, 0.12));
        float lit = exp(-dl * 3.2);
        vec3 nightC = (vec3(0.010, 0.017, 0.038) * (0.2 + 2.4 * lit) * (0.3 + 1.0 * yn) + vec3(0.050, 0.068, 0.110) * lit * lit * yn) * uMoonK + vec3(0.12, 0.15, 0.22) * pow(fs, 6.0) * lit * uMoonK;
        vec3 dayC = vec3(1.25, 0.66, 0.36) * lit * (0.25 + yn) + vec3(0.10, 0.14, 0.27) * (0.4 + 0.6 * yn);
        vec3 c = mix(nightC, dayC, uDawn);
        // 金の等高線から立つ霧：下から金色に照らされる
        if (uMist > 0.002) { float pg = texture(uH, uvOf(p.xz)).g * inMap(p.xz); c = mix(c, vec3(1.0, 0.55, 0.20) * (0.10 + 0.9 * lit) * (1.2 - 0.6 * yn) * mix(0.30, 1.25, pg) + vec3(0.06, 0.06, 0.13), uMist); }
        float dw = p.z - borderZ(p.x); c += COLD * uWall * wallX(p.x) * (exp(-abs(dw) * 3.5) * 0.8 + exp(-abs(dw) * 0.8) * 0.22) * (0.4 + 0.9 * lit) / (1.0 + 14.0 * (thick - 0.038));
        c += AKA * touchAt(p.xz, 0.03) * 0.3 * (1.0 - 0.9 * uDawn);
        c += COLD * max(uWall * smoothstep(1.0, 0.4, uRise), uCut) * inB(p.x) * exp(-abs(dw) * 45.0) * 1.6; // 上から見た幕＝雲の上の一本の線
        // 雲の濃淡の等しい所が光る線になる（雲の面に乗る。雲が薄れると、同じ線が地表に残る）
        if (uStripe > 0.002) { float cf = cfield(p.xz), fr = abs(fract(cf - 0.5) - 0.5), fr5 = abs(fract(cf / 5.0 - 0.5) - 0.5) * 5.0; float wd = 0.016 + 0.018 * t; c += vec3(0.40, 0.60, 1.0) * (smoothstep(wd, 0.0, fr) * 0.7 + smoothstep(wd * 1.7, 0.0, fr5) * 1.3) * uStripe * 1.0; }
        float a = 1.0 - exp(-d * dt * 55.0 / (1.0 + 9.0 * thick)); acc += T * a * c; T *= 1.0 - a; if (T < 0.02) break;
      }
    }
  }
  if (!wallDone) { acc += T * wallC; T *= 1.0 - wallA; }
  col = acc + col * T;
  // 埼玉の灯と、触れた所から灯へつながる光
  vec2 asp = vec2(uTanAsp.y, 1.0);
  { vec2 d = (vUv - uSaiS.xy) * asp; float r2 = dot(d, d); col += vec3(1.0, 0.74, 0.42) * uSaiS.z * (exp(-r2 / 0.00006) * 5.0 + exp(-r2 / 0.004) * 0.5 + 0.02 / (r2 * 60.0 + 0.02) * 0.4) * (0.8 + 0.2 * sin(uTime * 2.1)); }
  if (uSegK > 0.002) { vec2 a = uSeg.xy * asp, b = uSeg.zw * asp, q = vUv * asp; float h = clamp(dot(q - a, b - a) / max(dot(b - a, b - a), 1e-6), 0.0, 1.0); float ds = length(q - a - (b - a) * h); col += vec3(1.0, 0.78, 0.48) * uSegK * (exp(-ds * ds / 0.000004) * 2.5 + exp(-ds * ds / 0.0002) * 0.35) * (0.6 + 0.4 * sin(h * 40.0 - uTime * 6.0)); }
  o = vec4(col, dist);
}`,ce=`precision highp float; in vec4 vC; in float vDist; out vec4 o; uniform sampler2D tScene; uniform vec2 uRes; uniform float uPtK;
void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); a *= a; float sd = texture(tScene, gl_FragCoord.xy / uRes).a; if (vDist > sd + 0.02) discard; o = vec4(vC.rgb * a * vC.a * uPtK, 1.0); }`,le=j+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform float uSparkK; out vec4 vC; out float vDist;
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
}`,ue=j+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform sampler2D uPath; uniform float uSWall, uGate, uRow, uKind; out vec4 vC; out float vDist;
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
}`,de=j+`in vec4 aSeed; uniform mat4 uVP; uniform vec2 uRes; uniform vec3 uArcTo; uniform float uArcK; out vec4 vC; out float vDist;
void main(){
  float mover = step(0.72, aSeed.y); float dir = aSeed.w < 0.5 ? 1.0 : -1.0;
  float s = mix(aSeed.x, fract(aSeed.x + dir * uTime * (0.035 + 0.03 * aSeed.z)), mover);
  vec3 p = mix(uSai, uArcTo, s); p.y += sin(s * 3.14159) * 1.15 + 0.01; p += (hash33(aSeed.xyz * 71.0) - 0.5) * 0.012 * mover;
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  gl_PointSize = clamp(mix(1.3, 2.2 + 2.6 * aSeed.z, mover) * uRes.y / 900.0 * (0.6 + 1.2 / max(vDist, 0.5)), 1.2, 9.0);
  vC = vec4(mix(vec3(1.0, 0.66, 0.36) * 0.35, vec3(1.0, 0.80, 0.52) * 0.95, mover), uArcK * smoothstep(0.0, 0.04, s) * smoothstep(1.0, 0.96, s));
  if (uArcK < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;function et(e){let t=e.w,n=e.h,r=e.el,i=new Float32Array(t*n);for(let r=0;r<t*n;r++)i[r]=e.maskAt(r)/255;let a=[];for(;;){let e=new Uint16Array(t*n*2);for(let a=0;a<t*n;a++)e[a*2]=y.toHalfFloat(r[a]),e[a*2+1]=y.toHalfFloat(i[a]);if(a.push({data:e,width:t,height:n}),t===1&&n===1)break;let o=Math.max(1,t>>1),s=Math.max(1,n>>1),c=new Float32Array(o*s),l=new Float32Array(o*s);for(let e=0;e<s;e++)for(let a=0;a<o;a++){let s=Math.min(t-1,a*2),u=Math.min(t-1,a*2+1),d=Math.min(n-1,e*2)*t,f=Math.min(n-1,e*2+1)*t;c[e*o+a]=(r[d+s]+r[d+u]+r[f+s]+r[f+u])/4,l[e*o+a]=(i[d+s]+i[d+u]+i[f+s]+i[f+u])/4}r=c,i=l,t=o,n=s}let o=new D(a[0].data,e.w,e.h,g,b);return o.mipmaps=a,o.colorSpace=``,o.generateMipmaps=!1,o.minFilter=w,o.magFilter=te,o.wrapS=o.wrapT=S,o.needsUpdate=!0,o}async function tt(e){let t=await createImageBitmap(await(await fetch(e)).blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),n=new OffscreenCanvas(t.width,t.height).getContext(`2d`);n.drawImage(t,0,0);let r=n.getImageData(0,0,t.width,t.height).data,i=new Uint8Array(t.width*t.height);for(let e=0;e<i.length;e++)i[e]=r[e*4];let a=new D(i,t.width,t.height,f,p);return a.minFilter=a.magFilter=te,a.wrapS=a.wrapT=S,a.needsUpdate=!0,a}function nt(e,t,n,r,i,o){let s=new Float32Array(e),c=Math.round(e*o),l=e-c,u=r-t,d=n-i,f=Math.round(l*u/(u+d));for(let o=0;o<e;o++)s[o]=o<f?a(t,r,o/f):o<f+c?a(r,i,(o-f)/c):a(i,n,(o-f-c)/Math.max(1,e-1-f-c));return s}async function rt(e,s){let{renderer:g,terrain:y,mobile:b}=e,w=new ne(60,1,.005,80),j=new x,rt=await tt(s),M=new Uint8Array(24576),N=new D(M,256,96,f,p);N.minFilter=N.magFilter=te,N.wrapS=N.wrapT=S,N.needsUpdate=!0;let P=u.border,F=new Uint8Array(256),I=new D(F,256,1,f,p);I.minFilter=I.magFilter=te,I.wrapS=I.wrapT=S,I.needsUpdate=!0;let L=n(u.ridge),R=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=L.at(t/1e3),i=Math.abs(r-o(n));i<e&&(e=i,R=t/1e3)}}let z=L.at(R)[0],it=new C(-.18,.05,o(-.18)),at=new C(z,y.height(z,o(z))+.02,o(z)),B={uH:{value:et(y)},uHSize:{value:new h(y.w,y.h)},uBorder:{value:e.border},uBX:{value:new h(P.x0,P.x1)},uN:{value:e.noise},uTrail:{value:N},uStitch:{value:I},uLand:{value:rt},uCam:{value:new C},uSun:{value:new C(.9,.1,-.4).normalize()},uMoon:{value:new C(.52,.4,-.75).normalize()},uSai:{value:A},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:-.18},uYS:{value:1},uB:{value:0},uMorph:{value:0},uGoldA:{value:0},uWall:{value:1},uRise:{value:1},uC0:{value:.006},uC1:{value:.05},uCov:{value:.3},uStripe:{value:0},uMist:{value:0},uMoonK:{value:1},uCut:{value:0},uSaiK:{value:0},uLineK:{value:1},uHazeK:{value:1},uTouch:{value:Array.from({length:4},()=>new d(0,0,0,-99))},uVP:{value:j},uRes:{value:new h(1,1)},tScene:{value:null},uPtK:{value:1}},V=b?600:1200,H=b?740:1460,ot=nt(V,-4.75*l,4.75*l,-2.2,2.2,.72),st=nt(H,-5.5,5.5,-4.7,4.3,.84),ct=new Float32Array(V*H*2),U=0;for(let e=0;e<H;e++)for(let t=0;t<V;t++)ct[U++]=ot[t],ct[U++]=st[e];let lt=new T(ct,2),ut=new m({glslVersion:O,vertexShader:ae,fragmentShader:oe,uniforms:B}),dt=new _,en=(b?[1,2,4]:[1,3,6]).map(e=>{let t=[],n=[];for(let n=0;n<V-1;n+=e)t.push(n);t.push(V-1);for(let t=0;t<H-1;t+=e)n.push(t);n.push(H-1);let r=new Uint32Array((t.length-1)*(n.length-1)*6),i=0;for(let e=0;e<n.length-1;e++)for(let a=0;a<t.length-1;a++){let o=n[e]*V+t[a],s=n[e]*V+t[a+1],c=n[e+1]*V+t[a],l=n[e+1]*V+t[a+1];r[i++]=o,r[i++]=c,r[i++]=s,r[i++]=s,r[i++]=c,r[i++]=l}let a=new E;a.setAttribute(`aXZ`,lt),a.setIndex(new T(r,1));let o=new ee(a,ut);return o.frustumCulled=!1,dt.add(o),o}),W={uRight:{value:new C},uUp:{value:new C},uFwd:{value:new C},uTanAsp:{value:new h},uSteps:{value:Number(new URLSearchParams(location.search).get(`steps`))||(b?20:40)},uFar:{value:9},uSeg:{value:new d},uSegK:{value:0},uSaiS:{value:new C},uSoft:{value:0}},tn=new i(se,{...B,...W}),nn=(e,t)=>{let n=new Float32Array(e*4),r=t;for(let e=0;e<n.length;e++)r=r*1664525+0x3c6ef35f>>>0,n[e]=r/4294967296;let i=new E;return i.setAttribute(`aSeed`,new T(n,4)),i.setDrawRange(0,e),i},rn=(e,t,n,r=987654321)=>{let i=new v(nn(e,r),new m({glslVersion:O,vertexShader:t,fragmentShader:ce,uniforms:{...B,...n},blending:2,depthTest:!1,depthWrite:!1,transparent:!0}));return i.frustumCulled=!1,i},an={uSparkK:{value:0}},on={uPath:{value:L.tex},uSWall:{value:R},uGate:{value:0},uRow:{value:.5},uKind:{value:0}},sn={uArcTo:{value:at},uArcK:{value:0}},cn=rn(b?6e4:2e5,le,an,24681357),ln=rn(b?9e3:3e4,ue,on),un=rn(b?2600:6e3,de,sn,1357911),dn=new _;dn.add(cn,ln,un);for(let e of u.rivers){let t=n(e,256);dn.add(rn(b?1500:4e3,ue,{uPath:{value:t.tex},uSWall:{value:2},uGate:{value:1},uRow:{value:.5},uKind:{value:1}},55511+e.length))}let er=[[-.5,5.3],[-.3,4],[-.05,2.9],[.4,2.1],[.72,1.35],[.5,.75],[.05,.32],[-.18,o(-.18)],[-.2,-.85],[-.02,-1.7],[.25,-2.7]],tr=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i),nr=new Float32Array(500),rr=new Float32Array(500),ir=new Float32Array(500);for(let e=0;e<500;e++){let t=e/499*(er.length-1),n=Math.min(er.length-2,Math.floor(t)),r=t-n,i=e=>er[Math.max(0,Math.min(er.length-1,e))];nr[e]=tr(i(n-1)[0],i(n)[0],i(n+1)[0],i(n+2)[0],r),rr[e]=tr(i(n-1)[1],i(n)[1],i(n+1)[1],i(n+2)[1],r)}for(let e=0;e<500;e++){let t=0;for(let n=-6;n<=14;n++){let r=Math.max(0,Math.min(499,e+n));for(let e of[-.03,0,.03])t=Math.max(t,y.height(nr[r]+e,rr[r]),y.height(nr[r],rr[r]+e))}ir[e]=t+.058}for(let e=0;e<14;e++){let e=ir.slice();for(let t=1;t<499;t++)ir[t]=Math.max(e[t]*.5+(e[t-1]+e[t+1])*.25,e[t]-.004)}let ar=(e,t)=>{let n=c(e)*499,r=Math.min(498,Math.floor(n)),i=n-r;return t.set(a(nr[r],nr[r+1],i),a(ir[r],ir[r+1],i),a(rr[r],rr[r+1],i))},or=t(2,2,!0),G=new C,K=new C,sr=new C,cr=new C,lr=new C,ur=new C,q=new C,J=new C,dr=new C,Y=new C,ei=new C,ti=new C,X=new h,Z=new h,ni=new d,ri=0,ii=0,ai=-1,oi=0,si=0,ci=0,li=-.18,ui=0,di=-9,ea=!1,ta=0,Q=-1,na=-99,ra=0,$=null,ia=new URLSearchParams(location.search),aa=e.still||scrollY>40||ia.has(`p`);function oa(e,t){let n=Math.min(e,t)-.03,i=Math.max(e,t)+.03;for(let e=0;e<256;e++){let t=P.x0+(P.x1-P.x0)*e/255,a=Math.round(255*r(.03,0,Math.max(n-t,t-i,0)));a>F[e]&&(ci+=a-F[e],F[e]=a)}I.needsUpdate=!0}function sa(e,t,n){let i=(e-k)/(ie-k)*256,a=t/re*96,o=n/(ie-k)*256,s=n/re*96*.9;for(let e=Math.max(0,Math.floor(a-s));e<=Math.min(95,Math.ceil(a+s));e++)for(let t=Math.max(0,Math.floor(i-o));t<=Math.min(255,Math.ceil(i+o));t++){let n=Math.hypot((t-i)/o,(e-a)/s),c=Math.round(255*r(1,.2,n)),l=e*256+t;c>M[l]&&(si+=c-M[l],M[l]=c)}N.needsUpdate=!0,oa(e-n*.6,e+n*.6)}if(ia.has(`holes`)){for(let e=0;e<=20;e++)sa(a(-.42,-.2,e/20),.07+.05*Math.sin(e*.5),.03+.02*Math.sin(e*1.3)**2);for(let e=0;e<=12;e++)sa(a(0,.14,e/12),.11-.004*e,.028)}let ca=(e,t)=>{ni.set(e.x,e.y,e.z,1).applyMatrix4(j);let n=Math.max(ni.w,1e-4);return t.set(ni.x/n*.5+.5,ni.y/n*.5+.5,ni.w)};return{resize(e,n){or.dispose(),or=t(e,n,!0),B.uRes.value.set(e,n)},render(t,n){ai<0&&(ai=t.t);let i=aa?99:t.t-ai,s=t.p,l=t.portrait,u=1-(1-c(i/3.1))**3,d=(1-u)**1.6,f=r(.284,.372,s)*(1-r(.6,.69,s)),p=r(.74,.885,s),m=r(.9,1,s),h=r(.268,.3,s)*(1-r(.335,.378,s)),_=r(.585,.625,s)*(1-r(.655,.7,s)),v=h;r(.335,.38,s)*(1-r(.583,.612,s));let b=r(.3,.322,s)*(1-r(.615,.645,s)),ee=1+1.1*r(.3,.335,s)*(1-r(.615,.655,s)),x=r(.468,.62,s),S=r(.612,.645,s),C=r(.445,.53,s);Q<0||e.still?Q=C:Q+=Math.max(-t.dt*1.6,Math.min(t.dt*.42,C-Q)),Q>.004&&na<-50&&(na=t.t),Q<.002&&(na=-99);let T=e.still?0:Math.exp(-(((t.t-na-.25)/.22)**2)),te=s<.25?a(0,.232,s/.25):a(.232,.273,r(.25,.288,s)),E=s<.45?a(0,.415,u)+te+.004*Math.sin(t.t*.23)*u:a(.6,.93,c((s-.585)/.3))+.003*Math.sin(t.t*.23);if(ar(E,G),ar(E+.055,K),G.y+=+d,K.y-=.045+d*.05,ar(E+.055+d*.5,q),K.x=q.x,K.z=q.z,s<.45){let e=r(.52,.68,E)*(1-r(.7,.78,E));K.y+=e*.11,G.y+=e*.015}else G.y+=.012,K.y+=.012;let D=r(.385,.455,s),O=r(.47,.575,s);ta+=t.dt*(.03+.04*D*(1-O))*(f>.01);let ne=Math.max(1,.62/t.aspect),ae=(l?.05:.22)+ta+D*1.7+O*.9,oe=a(a(.78,.5,D),.27,O),se=a(a(8.4*ne,2.35*Math.min(ne,1.5),D**.8),8.5*ne,O*O*(3-2*O));cr.set(0,.1,-.35).lerp(it,D*(1-O)),sr.set(cr.x+Math.sin(ae)*Math.cos(oe)*se,cr.y+Math.sin(oe)*se,cr.z+Math.cos(ae)*Math.cos(oe)*se),G.lerp(sr,f),K.lerp(cr,f);let ce=l?8:4.2,le=l?3.4:2,ue=l?3.9:2.77,de=.968,et=.249;lr.set(A.x+de*ce,le,A.z+et*ce),ur.set(A.x-de*ue,0,A.z-et*ue),lr.lerp(q.set(A.x+de*.75,.2,A.z+et*.75),m*m*(3-2*m)),ur.lerp(A,m),G.lerp(lr,p),K.lerp(ur,p),G.y+=Math.sin(Math.PI*p)*1.5;let tt=a(a(a(l?84:62,l?46:38,f),l?44:32,p),l?60:44,m);ri+=((t.pointer.has?t.pointer.x:0)*a(.1,.04,f)-ri)*Math.min(1,t.dt*3),ii+=((t.pointer.has?t.pointer.y:0)*a(.05,.03,f)-ii)*Math.min(1,t.dt*3);let nt=ti.lengthSq()>0?G.distanceTo(ti)/Math.max(t.dt,.001):0;ti.copy(G),oi+=(nt-oi)*Math.min(1,t.dt*6);let rt=(1-f)*(1-p),M=Math.min(1,oi*.6)*.004*rt;G.x+=Math.sin(t.t*31)*M,G.y+=Math.sin(t.t*37+1)*M,w.fov=tt,w.aspect=t.aspect,w.position.copy(G),w.up.set(0,1,0),w.lookAt(K),w.rotateY(-ri),w.rotateX(ii),w.updateProjectionMatrix(),w.updateMatrixWorld(),j.multiplyMatrices(w.projectionMatrix,w.matrixWorldInverse);let N=w.matrixWorld.elements;dr.set(N[0],N[1],N[2]),Y.set(N[4],N[5],N[6]),ei.set(-N[8],-N[9],-N[10]);let I=Math.tan(tt*Math.PI/360),L=aa?0:1-r(.2,1.25,i),R=Math.max(a(.044,1.6,L),a(.044,.4,v),a(.044,.3,_));B.uC1.value=R-x*.008*(1-v);let at=a(.36+x*.05+.3*p,a(.2,.1,v),Math.max(L,v));B.uCov.value=s>.33&&s<.45?a(.1,.82,c((s-.336)/.056)):s>=.45&&s<.65?a(.82,.36+x*.05,c((s-.583)/.062)):at,B.uMoonK.value=2.2+3.2*L+1.2*h,B.uMist.value=_*.85,B.uStripe.value=r(.285,.31,s)*(1-r(.34,.378,s)),B.uPtK.value=1-Math.max(L,v)*.95,B.uWall.value=1-r(.315,.352,s),B.uRise.value=(aa?1:a(.3,1,1-(1-r(1,2.9,i))**2))*(1-.75*r(.3,.35,s)),B.uB.value=b,B.uYS.value=ee,B.uMorph.value=s<.5?r(.335,.395,s):1,B.uGoldA.value=S,B.uCut.value=r(.31,.345,s)*(1-S),B.uDawn.value=x,B.uD.value=Q,B.uSeedX.value=li,B.uTime.value=t.t,B.uCam.value.copy(G),B.uLineK.value=1-.35*D*(1-O),B.uSun.value.set(.9,.05+.2*x+.05*Math.sin(t.t*.05)*S,-.42+.06*Math.sin(t.t*.037)*S).normalize(),B.uSaiK.value=r(.7,.8,s),B.uHazeK.value=1-.78*p,W.uSoft.value=p,W.uFar.value=a(9,60,Math.max(p,r(1.2,3,G.y))),an.uSparkK.value=1-r(.6,.66,s),sn.uArcK.value=r(.76,.86,s)*(1-.6*m);let V=t.pointer,H=!1;if(V.has){if(J.copy(ei).addScaledVector(dr,V.x*I*t.aspect).addScaledVector(Y,V.y*I).normalize(),V.moved&&B.uWall.value>.6&&s<.29){let e=(o(G.x)-G.z)/(Math.abs(J.z)>1e-4?J.z:1e-4);for(let t=0;t<5;t++)e=(o(G.x+J.x*e)-G.z)/(Math.abs(J.z)>1e-4?J.z:1e-4);let t=G.x+J.x*e,n=G.y+J.y*e;if(e>0&&e<3.2&&t>k&&t<ie&&n>y.height(t,o(t))-.02&&n<re){let r=a(.03,.085,c(e/2))*a(1.25,.55,c(V.speed*9)),i=Math.max(0,n);if($&&Math.hypot(t-$[0],i-$[1])<.6){let e=Math.ceil(Math.hypot(t-$[0],i-$[1])/(r*.5));for(let n=1;n<=e;n++)sa(a($[0],t,n/e),a($[1],i,n/e),r)}else sa(t,i,r);$=[t,i]}else $=null}let e=a(.03,.04*ee,b),n=J.y<-.001?(e-G.y)/J.y:-1;if(n>0&&n<60){if(Z.set(G.x+J.x*n,G.z+J.z*n),H=!0,(V.moved||t.t-di>.3)&&t.t-di>.11&&(f>.2||n<5)&&(ui=(ui+1)%4,di=t.t,B.uTouch.value[ui].set(Z.x,Z.y,1,t.t)),V.moved&&ea&&b>.9&&s>.33&&Q<.3){let e=X.y-o(X.x),t=Z.y-o(Z.x);(e*t<=0||Math.abs(t)<.02)&&Math.max(Z.x,X.x)>P.x0-.03&&Math.min(Z.x,X.x)<P.x1+.03&&X.distanceTo(Z)<1.5&&oa(X.x,Z.x)}V.moved&&(X.copy(Z),ea=!0)}else V.moved&&(ea=!1)}if(ci>300&&Q<.01){let e=0,t=0;for(let n=0;n<256;n++)e+=F[n]*n,t+=F[n];li=P.x0+e/Math.max(1,t)/255*(P.x1-P.x0)}let ot=Math.round((z-P.x0)/(P.x1-P.x0)*255);on.uGate.value+=(Math.max(r(.1,.5,Q),F[Math.max(0,Math.min(255,ot))]/255*.9)-on.uGate.value)*Math.min(1,t.dt*1.5),ca(A,q);let st=+(q.z>.05);W.uSaiS.value.set(q.x,q.y,B.uSaiK.value*st*a(.35,1,p)),ra+=((V.has&&H&&p>.6&&m<.5&&st?1:0)-ra)*Math.min(1,t.dt*4),H&&(J.set(Z.x,0,Z.y),ca(J,Y),W.uSeg.value.set(Y.x,Y.y,q.x,q.y)),W.uSegK.value=ra;let ct=r(.925,.995,s);e.post.lift=ct,e.post.liftCenter.set(q.x+(V.has?V.x*.05:0),q.y+(V.has?V.y*.05:0));let U=tn.mat.uniforms;U.uRight.value.copy(dr),U.uUp.value.copy(Y.set(N[4],N[5],N[6])),U.uFwd.value.copy(ei),U.uTanAsp.value.set(I,t.aspect),g.setRenderTarget(or),g.setClearColor(0,0),g.clear(!0,!0,!1);let lt=g.getContext();lt.clearBufferfv(lt.COLOR,0,[0,0,0,1e3]);let ut=G.y>3||p>.3?2:+(G.y>.5);en.forEach((e,t)=>{e.visible=t===ut&&!ia.has(`noterr`)}),g.render(dt,w),B.tScene.value=or.texture,tn.render(g,n),g.render(dn,w),e.post.blur=Math.min(.2,oi*.09*rt+.5*oi*.02*(1-rt))*(1-r(3.2,4.2,i)*.5)+.05*T,e.post.aberration=(7e-4+.006*T)/(1+6*e.post.blur),e.post.bloom=.85+.25*Math.sin(Math.PI*c(Q))*(1-S),e.post.exposure=(1-.35*r(.262,.285,s)*(1-r(.3,.325,s)))*a(1.15,.85,x)*(1+.5*d)*(1-.15*_)*(1-.22*Math.sin(Math.PI*c(Q))*(1-S))*(1-.15*D*(1-O))}}}var M=document.getElementById(`cv`),N=document.getElementById(`story`),P=document.getElementById(`hint`),F=[...document.querySelectorAll(`.step`)],I=new URLSearchParams(location.search).has(`notext`),L=null,R=null,z=0,it=()=>{if(document.documentElement.hasAttribute(`data-proto-still`))return;let e=Math.max(0,Math.min(1,scrollY/Math.max(1,N.offsetHeight-innerHeight)));L=null;for(let t of F){let n=e>=Number(t.dataset.from)&&e<Number(t.dataset.to);if(t.classList.toggle(`on`,n&&!I),n&&!t.classList.contains(`end`)){let e=t.firstElementChild.getBoundingClientRect();L=[e.left/innerWidth,1-e.bottom/innerHeight,e.right/innerWidth,1-e.top/innerHeight]}}P.textContent=e>.06&&e<.25?`光の幕をなぞると、穴が開きます`:e>.34&&e<.45?`線をまたいでなぞると、縫えます`:``},at=performance.now(),B=()=>{R&&(z+=((L&&(scrollY>40||performance.now()-at>1500)?1:0)-z)*.06,R.shade=z,L&&R.shadeRect.set(...L)),requestAnimationFrame(B)};addEventListener(`scroll`,it,{passive:!0}),addEventListener(`resize`,it),e(M,N,e=>rt(e,M.dataset.land),{stillP:.705,stillT:8,dprCap:1.5}).then(e=>{R=e.post,it(),e.reduced||B()}).catch(e=>{console.error(e),document.querySelector(`.loading`).textContent=`この環境では表示できません`});