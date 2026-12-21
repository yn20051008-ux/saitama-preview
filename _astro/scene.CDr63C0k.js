import{A as e,B as t,C as n,D as r,E as i,F as a,H as o,I as s,L as c,M as l,O as u,P as d,R as f,S as p,T as m,U as h,V as g,_,b as v,d as y,f as b,i as ee,j as te,k as x,l as S,m as C,p as w,r as T,s as E,t as D,u as ne,v as O,w as k,y as A,z as j}from"./core.DaFbhg7m.js";function re(e,t,n,r){let a=e,o=t,s=n,c=r,l=[];for(;;){let e=new Uint16Array(s*c*2);for(let t=0;t<s*c;t++)e[t*2]=i.toHalfFloat(a[t]),e[t*2+1]=i.toHalfFloat(o[t]);if(l.push({data:e,width:s,height:c}),s===1&&c===1)break;let t=Math.max(1,s>>1),n=Math.max(1,c>>1),r=new Float32Array(t*n),u=new Float32Array(t*n);for(let e=0;e<n;e++)for(let n=0;n<t;n++){let i=Math.min(s-1,n*2),l=Math.min(s-1,n*2+1),d=Math.min(c-1,e*2)*s,f=Math.min(c-1,e*2+1)*s;r[e*t+n]=(a[d+i]+a[d+l]+a[f+i]+a[f+l])/4,u[e*t+n]=(o[d+i]+o[d+l]+o[f+i]+o[f+l])/4}a=r,o=u,s=t,c=n}return l}var M={note:`主な経由地を結んだ曲線。線路の正確な形ではない`,pts:[[1.0087,2.8983],[1.0078,2.897],[1.0054,2.8931],[1.0015,2.8869],[.9962,2.8785],[.9897,2.8681],[.9821,2.8557],[.9735,2.8417],[.9639,2.8262],[.9536,2.8093],[.9427,2.7912],[.9312,2.7721],[.9193,2.7522],[.9071,2.7315],[.8948,2.7103],[.8823,2.6888],[.8699,2.6671],[.8577,2.6454],[.8458,2.6238],[.8343,2.6025],[.8234,2.5817],[.813,2.5615],[.8035,2.5422],[.7948,2.5239],[.7871,2.5067],[.7808,2.491],[.7751,2.4751],[.7699,2.459],[.7653,2.4427],[.7611,2.4263],[.7572,2.4097],[.7536,2.3931],[.7503,2.3764],[.7471,2.3597],[.744,2.343],[.7409,2.3264],[.7377,2.3098],[.7345,2.2933],[.731,2.277],[.7273,2.2609],[.7232,2.245],[.7188,2.2293],[.7139,2.2139],[.7084,2.1988],[.7024,2.184],[.6957,2.1696],[.6882,2.1556],[.6799,2.1421],[.6708,2.129],[.6601,2.1154],[.6487,2.1023],[.6367,2.0896],[.624,2.0774],[.6108,2.0654],[.5969,2.0539],[.5826,2.0426],[.5678,2.0317],[.5525,2.021],[.5368,2.0106],[.5207,2.0004],[.5042,1.9904],[.4874,1.9806],[.4704,1.971],[.4531,1.9615],[.4355,1.9521],[.4178,1.9428],[.3999,1.9336],[.3819,1.9244],[.3639,1.9152],[.3457,1.906],[.3276,1.8968],[.3095,1.8876],[.2914,1.8782],[.2697,1.8676],[.247,1.8577],[.2233,1.8484],[.1988,1.8396],[.1735,1.8313],[.1476,1.8233],[.1213,1.8156],[.0945,1.8081],[.0675,1.8007],[.0404,1.7934],[.0133,1.786],[-.0137,1.7785],[-.0406,1.7708],[-.0671,1.7628],[-.0931,1.7545],[-.1186,1.7457],[-.1433,1.7364],[-.1673,1.7265],[-.1904,1.7159],[-.2124,1.7045],[-.2333,1.6923],[-.2529,1.6792],[-.2711,1.665],[-.2878,1.6498],[-.3015,1.6353],[-.3143,1.6202],[-.3262,1.6043],[-.3374,1.5878],[-.3478,1.5706],[-.3576,1.553],[-.3667,1.5348],[-.3752,1.5161],[-.3832,1.497],[-.3907,1.4776],[-.3978,1.4579],[-.4044,1.4378],[-.4107,1.4176],[-.4167,1.3971],[-.4225,1.3766],[-.428,1.356],[-.4334,1.3353],[-.4387,1.3146],[-.444,1.294],[-.4492,1.2735],[-.4545,1.2532],[-.4599,1.233],[-.4654,1.2131],[-.4711,1.1935],[-.4767,1.1741],[-.4821,1.1545],[-.4874,1.1347],[-.4924,1.1147],[-.4973,1.0946],[-.5019,1.0743],[-.5065,1.054],[-.5108,1.0335],[-.515,1.0131],[-.5191,.9926],[-.523,.9722],[-.5268,.9518],[-.5305,.9315],[-.5341,.9113],[-.5376,.8912],[-.541,.8713],[-.5443,.8516],[-.5476,.8322],[-.5508,.813],[-.5539,.7941],[-.557,.7755],[-.56,.7572],[-.5631,.7393],[-.5661,.7218],[-.5683,.7085],[-.5702,.6954],[-.572,.6825],[-.5736,.6697],[-.575,.6571],[-.5762,.6447],[-.5774,.6325],[-.5785,.6203],[-.5796,.6083],[-.5806,.5964],[-.5816,.5846],[-.5827,.5728],[-.5838,.5612],[-.585,.5496],[-.5864,.538],[-.5878,.5265],[-.5895,.515],[-.5913,.5035],[-.5934,.492],[-.5957,.4805],[-.5983,.4689],[-.6012,.4573],[-.6044,.4457],[-.608,.434],[-.6122,.4214],[-.6166,.4085],[-.6212,.3955],[-.626,.3823],[-.6311,.369],[-.6364,.3556],[-.6419,.3422],[-.6476,.3288],[-.6534,.3154],[-.6595,.3021],[-.6657,.2888],[-.6722,.2757],[-.6787,.2627],[-.6855,.25],[-.6924,.2374],[-.6994,.2251],[-.7066,.2132],[-.714,.2015],[-.7214,.1903],[-.729,.1794],[-.7367,.1689],[-.7445,.159],[-.7524,.1495],[-.7604,.1406],[-.7669,.1339],[-.7734,.1277],[-.78,.1221],[-.7866,.1168],[-.7932,.112],[-.8,.1075],[-.8068,.1032],[-.8136,.0993],[-.8206,.0955],[-.8277,.0918],[-.8349,.0882],[-.8422,.0847],[-.8496,.0812],[-.8572,.0777],[-.8649,.074],[-.8727,.0702],[-.8807,.0663],[-.8889,.062],[-.8973,.0576],[-.9059,.0527],[-.9146,.0475],[-.9236,.0419],[-.9327,.0358],[-.9421,.0292],[-.9622,.0147],[-.9849,-.0016],[-1.0098,-.0194],[-1.0368,-.0386],[-1.0655,-.0592],[-1.0957,-.0809],[-1.1271,-.1036],[-1.1593,-.1272],[-1.1922,-.1515],[-1.2254,-.1764],[-1.2587,-.2018],[-1.2918,-.2275],[-1.3244,-.2533],[-1.3562,-.2791],[-1.387,-.3048],[-1.4165,-.3303],[-1.4444,-.3553],[-1.4704,-.3798],[-1.4942,-.4036],[-1.5157,-.4266],[-1.5344,-.4486],[-1.5501,-.4694],[-1.5625,-.489],[-1.5714,-.5072],[-1.5742,-.5149],[-1.5764,-.5222],[-1.578,-.5294],[-1.5791,-.5363],[-1.5796,-.5431],[-1.5797,-.5497],[-1.5794,-.5562],[-1.5788,-.5626],[-1.5778,-.5689],[-1.5766,-.5752],[-1.5751,-.5814],[-1.5735,-.5876],[-1.5717,-.5938],[-1.5698,-.6001],[-1.5678,-.6064],[-1.5659,-.6128],[-1.564,-.6194],[-1.5622,-.626],[-1.5605,-.6329],[-1.5589,-.6399],[-1.5576,-.6471],[-1.5566,-.6546],[-1.5558,-.6623],[-1.5554,-.6703],[-1.5552,-.6826],[-1.555,-.6953],[-1.5548,-.7083],[-1.5547,-.7217],[-1.5547,-.7353],[-1.5548,-.7493],[-1.5549,-.7635],[-1.5551,-.778],[-1.5554,-.7927],[-1.5558,-.8077],[-1.5563,-.8229],[-1.5569,-.8383],[-1.5576,-.8539],[-1.5584,-.8697],[-1.5593,-.8857],[-1.5603,-.9017],[-1.5614,-.9179],[-1.5626,-.9343],[-1.5639,-.9507],[-1.5654,-.9672],[-1.567,-.9838],[-1.5688,-1.0005],[-1.5706,-1.0171],[-1.5726,-1.0339],[-1.5751,-1.0555],[-1.5774,-1.0783],[-1.5796,-1.1021],[-1.5817,-1.1268],[-1.5837,-1.1522],[-1.5858,-1.1783],[-1.588,-1.2048],[-1.5903,-1.2316],[-1.5927,-1.2587],[-1.5954,-1.2858],[-1.5984,-1.3129],[-1.6017,-1.3398],[-1.6054,-1.3663],[-1.6095,-1.3924],[-1.6142,-1.4179],[-1.6193,-1.4427],[-1.6251,-1.4665],[-1.6315,-1.4894],[-1.6387,-1.5112],[-1.6465,-1.5316],[-1.6552,-1.5507],[-1.6647,-1.5682],[-1.6752,-1.584],[-1.6866,-1.5981],[-1.6958,-1.6073],[-1.7055,-1.6154],[-1.7157,-1.6225],[-1.7263,-1.6286],[-1.7374,-1.6339],[-1.7489,-1.6384],[-1.7608,-1.6423],[-1.773,-1.6455],[-1.7856,-1.6483],[-1.7985,-1.6506],[-1.8117,-1.6527],[-1.8251,-1.6545],[-1.8388,-1.6562],[-1.8527,-1.6578],[-1.8668,-1.6596],[-1.8811,-1.6614],[-1.8956,-1.6635],[-1.9101,-1.6659],[-1.9248,-1.6688],[-1.9395,-1.6722],[-1.9543,-1.6761],[-1.9691,-1.6808],[-1.9839,-1.6862],[-1.9987,-1.6925],[-2.0228,-1.7041],[-2.0494,-1.718],[-2.0783,-1.7338],[-2.1091,-1.7515],[-2.1416,-1.7707],[-2.1754,-1.7912],[-2.2102,-1.8128],[-2.2457,-1.8351],[-2.2815,-1.858],[-2.3174,-1.8813],[-2.3529,-1.9045],[-2.3879,-1.9276],[-2.4218,-1.9503],[-2.4546,-1.9722],[-2.4857,-1.9933],[-2.5149,-2.0132],[-2.5419,-2.0316],[-2.5664,-2.0485],[-2.5879,-2.0633],[-2.6063,-2.0761],[-2.6212,-2.0864],[-2.6322,-2.0941],[-2.639,-2.0989],[-2.6414,-2.1006]],cities:[[1.0087,2.8983],[-.608,.434],[-1.5726,-1.0339],[-2.6414,-2.1006]]},ie=.46,ae=w.border.x0-.45,oe=w.border.x1+.45,se=new h(3.75*D,-4,10.5*D,12),N=new h(-12.75*D,-8,31*D,18),ce=new o((139.65-127.75)*D,0,2.1400000000000006),P=`
precision highp float; precision highp sampler3D;
uniform sampler2D uH, uH0, uBorder, uLand, uTrail, uStitch, uHJ, uHW; uniform sampler3D uN; uniform float uHF, uHL, uH0L, uJpOn; uniform vec2 uBX, uHSize, uRes, uLC; uniform vec4 uMap, uMapJ, uMapW, uSR;
uniform vec3 uCam, uSun, uMoon, uSai;
uniform float uTime, uDawn, uD, uSeedX, uYS, uB, uMorph, uGoldA, uWall, uRise, uC0, uC1, uCov, uStripe, uMist, uMoonK, uCut, uSaiK, uLineK, uHazeK, uJP, uBillow, uLift, uWideOn, uShow, uBeat, uBeatK, uUnify, uFoot, uSK;
uniform vec4 uTouch[4];
const float COS = ${D.toFixed(6)}; const float HS = ${T.toExponential(6)};
const float WALL_H = ${ie.toFixed(3)}; const float WX0 = ${ae.toFixed(4)}; const float WX1 = ${oe.toFixed(4)};
const vec3 COLD = vec3(0.72, 0.86, 1.0); const vec3 AKA = vec3(1.0, 0.56, 0.24);
float hash21(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec3 hash33(vec3 p3){ p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y); }
float fbm2(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
vec2 uvOf(vec2 xz){ return (xz - uMap.xy) / uMap.zw; }
// 半島の標高：最初の粗い版（uH0）から細かい版（uH）へ移る間（uHF が 0→1）だけ2枚を混ぜる。
// 縮小版の段は細かい版を基準に数える（uHL・uH0L＝その版が細かい版より何段粗いか）
vec4 tH(vec2 u){ vec4 a = texture(uH,u); return uHF < 0.999 ? mix(texture(uH0,u), a, uHF) : a; }
vec4 tHL(vec2 u, float l){ vec4 a = textureLod(uH,u, max(l - uHL, 0.0)); return uHF < 0.999 ? mix(textureLod(uH0,u, max(l - uH0L, 0.0)), a, uHF) : a; }
const vec3 PORC = vec3(0.908, 0.933, 0.925); const vec3 SUMI = vec3(0.022, 0.034, 0.055);
// 標高データのある範囲の内側で1、縁で0（縁の外は平らな面へつなぐ）
float inMap(vec2 xz){ vec2 u = uvOf(xz), e = min(u, 1.0 - u); return smoothstep(0.0, 0.035, min(e.x, e.y)); }
vec2 rawH(vec2 xz){ return tH(uvOf(xz)).rg; }
// 半島（細かい）→ 日本側（中くらい）→ 広域（粗い）の3つの標高を、範囲の縁でなめらかにつなぐ。縁で平らにしない（直線の段差を作らない）
vec2 uvJ(vec2 xz){ return (xz - uMapJ.xy) / uMapJ.zw; }
vec2 uvW(vec2 xz){ return (xz - uMapW.xy) / uMapW.zw; }
float edgeDeg(vec2 u, vec2 deg){ vec2 e = min(u, 1.0 - u) * deg; return min(e.x, e.y); }
float inMapJ(vec2 xz){ return smoothstep(0.0, 0.4, edgeDeg(uvJ(xz), vec2(10.5, 12.0))) * uJpOn; } // 日本側は読めたら薄く入れる（読む前は場面の外の平らな面）
// 広域の外周 約1°：地形・等高線・海岸線を0まで薄める（データの端を直線として見せない）
float wideK(vec2 xz){ return smoothstep(0.0, 1.0, edgeDeg(uvW(xz), vec2(31.0, 18.0))) * uWideOn; }
float outerE(vec2 xz){ return mix(texture(uHW, uvW(xz)).r * step(0.001, uWideOn), texture(uHJ, uvJ(xz)).r, inMapJ(xz)); }
float elevAll(vec2 xz){ return mix(outerE(xz), tH(uvOf(xz)).r, inMap(xz)); }
/** 標高データのある所で1、外で0（広域を読み込む前は、半島と日本側だけ） */
float dataK(vec2 xz){ return max(wideK(xz), max(inMap(xz), inMapJ(xz))); }
float hOf(vec2 xz){ return max(elevAll(xz), 0.0) * HS * uYS * dataK(xz); }
// 影は軽い近似（半島と広域の2つだけ）
float hShadow(vec2 xz){ return max(mix(texture(uHW, uvW(xz)).r * step(0.001, uWideOn), tH(uvOf(xz)).r, inMap(xz)), 0.0) * HS * uYS * dataK(xz); }
// なめらかな補間（3次のBスプライン）で読む標高(m)。等高線と近くの山肌に使う
float elevBic(vec2 xz){
  vec2 st = uvOf(xz) * uHSize - 0.5, i = floor(st), f = st - i, f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0, w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0, w2 = (1.0 + 3.0 * f + 3.0 * f2 - 3.0 * f3) / 6.0, w3 = f3 / 6.0;
  vec2 g0 = w0 + w1, g1 = w2 + w3, h0 = (i + w1 / g0 - 0.5) / uHSize, h1 = (i + w3 / g1 + 1.5) / uHSize;
  return g0.y * (g0.x * tHL(vec2(h0.x, h0.y), 0.0).r + g1.x * tHL(vec2(h1.x, h0.y), 0.0).r) + g1.y * (g0.x * tHL(vec2(h0.x, h1.y), 0.0).r + g1.x * tHL(vec2(h1.x, h1.y), 0.0).r);
}
float landWide(vec2 xz){ return texture(uLand, vec2((xz.x / COS + 15.75) / 36.0, (xz.y + 12.0) / 24.0)).r; }
vec2 hl(vec4 t){ return t.xy + t.zw; } // 線の位置は半精度2つ（上位＋残り）で持つ（core.ts の pathTexture・borderTexture）
float borderZ(float x){ vec4 t = texture(uBorder, vec2((x - uBX.x) / (uBX.y - uBX.x), 0.5)); return t.r + t.g; }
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
`,le=P+`in vec2 aXZ; uniform mat4 uVP; out vec3 vP; out float vRip;
void main(){ vRip = rippleOf(aXZ) * uB; float h = hOf(aXZ); vP = vec3(aXZ.x, h + vRip * 0.022 * (0.4 + step(0.0001, h)), aXZ.y); gl_Position = uVP * vec4(vP, 1.0); }`,F=`float inkMask(){ if (uLift < 0.0005) return 0.0; vec2 uv = gl_FragCoord.xy / uRes; float r = length((uv - uLC) * vec2(uRes.x / uRes.y, 1.0)), R = uLift * 2.9; return 1.0 - smoothstep(R - 0.55, R, r); }
// 見出しの四角（文の下の影）の中：等高線と発光を抑える
float shadeIn(){ if (uSK < 0.001) return 0.0; vec2 uv = gl_FragCoord.xy / uRes, q = max(uSR.xy - uv, uv - uSR.zw) * vec2(uRes.x / uRes.y, 1.0); float dd = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0); return smoothstep(0.07, -0.01, dd) * uSK; }
`,ue=P+F+`in vec3 vP; in float vRip; out vec4 o;
float shadow(vec3 p, vec3 L){ float s = 1.0, t = 0.012; for (int i = 0; i < 22; i++) { vec3 q = p + L * t; float d = q.y - hShadow(q.xz); s = min(s, 10.0 * d / t + 0.2); if (s < 0.02) break; t += 0.012 + t * 0.22; } return clamp(s, 0.0, 1.0); }
// 画面上の太さが一定の線。線が画素より細かく詰まる距離では、線をやめて淡い面にする
float lineOf(float f, float wpx){ float fw = fwidth(f); float l = 1.0 - smoothstep(fw * (wpx - 1.0) * 0.5, fw * (wpx + 1.0) * 0.5, abs(fract(f - 0.5) - 0.5)); return mix(l, 0.14 * wpx, smoothstep(0.18, 0.5, fw)); }
void main(){
  vec2 xz = vP.xz; vec2 rh = rawH(xz); vec3 V = uCam - vP; float dist = length(V); V /= dist;
  float foot = length(fwidth(uvOf(xz) * uHSize)), em = inMap(xz), wk = dataK(xz), emW = wk;
  // 半島の外（日本列島・大陸側）も同じ描き方。半島の範囲の縁では、外の標高へなめらかに移る
  float m = mix(outerE(xz), mix(elevBic(xz), rh.x, smoothstep(0.7, 1.6, foot)), em), pen = smoothstep(0.3, 0.7, rh.y) * em;
  float lw = landWide(xz), fwl = fwidth(lw), sIn = shadeIn();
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
    colA *= mix(0.55, 1.0, max(pen, uJP));
    // B の見え方：暗い面に光る等高線
    vec3 ec = mix(vec3(0.04, 0.20, 0.72), vec3(0.16, 0.72, 1.0), smoothstep(0.0, 900.0, m)); ec = mix(ec, vec3(0.86, 0.96, 1.0), smoothstep(700.0, 2000.0, m));
    ec = mix(vec3(0.42, 0.62, 1.0), ec, mo);
    float pulse = 0.62 + 0.38 * sin(li * 1.7 + uTime * 1.6 + xz.x * 2.0 + xz.y * 1.3);
    float sweep = exp(-abs(fract(m / 2400.0 - uTime * 0.11) - 0.5) * 16.0), scan = exp(-abs(fract((xz.y + 5.0) / 3.3 + uTime * 0.07) - 0.5) * 40.0);
    vec3 warm = mix(vec3(1.0, 0.46, 0.14), vec3(1.0, 0.90, 0.70), smoothstep(100.0, 1700.0, m));
    vec3 lc = mix(ec * (pulse + sweep * 1.6 + scan * 1.2), warm * (0.55 + 0.3 * pulse + 0.9 * sweep + 0.6 * scan), lit) + vec3(1.0, 0.80, 0.55) * flash * 3.0;
    vec3 lines = lc * L * (1.0 - inGap) * mix(mix(0.3, 1.0, max(pen, uJP)), 1.0, 1.0 - mo) * emW * uLineK;
    // 二つの拍：分断の間は南と北が互い違いに明滅し、線が消えると一つの拍に揃う
    lines *= mix(1.0, 0.6 + 0.4 * sin(uBeat + 3.14159 * (1.0 - uUnify) * smoothstep(-0.03, 0.03, dz)), uBeatK);
    lines += COLD * (L + 0.1) * endGlow * 0.9 * uCut;
    lines += (ec + vec3(0.3)) * L * touch * 0.5 * (1.0 - 0.7 * lit) + mix(COLD, vec3(1.0, 0.8, 0.5), lit) * L * max(vRip, 0.0) * 0.7 * nearK;
    float thread = (1.0 - smoothstep(0.045, 0.055, ad)) * smoothstep(0.30, 0.5, abs(fract(xz.x * 70.0 + sign(dz) * 0.25) - 0.5) * 2.0 * (0.4 + 0.6 * ad / 0.05));
    lines += AKA * 0.9 * nearK * smoothstep(0.35, 0.8, st) * ib * (thread + exp(-ad * ad / 0.00002)) * (1.0 - smoothstep(0.1, 0.4, uD)) * uCut;
    lines *= 1.0 - 0.75 * sIn; // 見出しの四角の中では、等高線を3割以下に
    vec3 colB = mix(vec3(0.003, 0.006, 0.016), vec3(0.030, 0.030, 0.060), uDawn) + lines;
    // 夜明けの世界：山肌の上に金の等高線が重なる。夜の A では、近くの線だけが淡く見える
    float aK = uGoldA * (0.55 + 0.45 * exp(-dist * 0.35)) + (1.0 - uGoldA) * 0.13 * exp(-dist * 1.6) * (1.0 - smoothstep(0.5, 1.5, fwidth(f1)));
    colA += (warm * pen * uGoldA * smoothstep(2.5, 9.0, dist) * 0.55 * (0.7 + 0.3 * pulse)) * (1.0 - 0.75 * sIn);
    colA += lines * aK + (COLD * 0.5 + AKA * 1.4 * (l1 + 0.25)) * touch * 0.45 * (1.0 - 0.8 * uDawn) * (1.0 - uGoldA);
    col = mix(colA, colB, uB);
  } else {
    col = seaC(xz, V, dist);
    float lb = lineOf(f1, 1.1), coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.8, abs(m));
    vec3 bl = mix(vec3(0.02, 0.07, 0.22), vec3(0.5, 0.3, 0.2), uDawn * 0.6) * lb * (0.5 + 0.4 * sin(m * 0.004 + uTime * 0.8)) + mix(vec3(0.25, 0.7, 1.0), vec3(1.0, 0.7, 0.4), lit) * coast * 0.9 * mo * mix(0.45, 1.0, em);
    bl += vec3(0.1, 0.3, 0.6) * lb * touch + vec3(0.2, 0.5, 0.9) * lb * max(vRip, 0.0) * 1.5;
    col += (bl + vec3(0.42, 0.62, 1.0) * (lb * 0.55 + lineOf(f1 / 5.0, 2.1)) * (1.0 - mo) * 0.8) * uB * mix(em, emW * emW, mo) * uLineK * (1.0 - uJP) * mix(1.0, exp(-dist * 0.16), mo) * (1.0 - 0.75 * sIn);
    col += COLD * wl * exp(-ad * 1.6) * 0.25 * (1.0 - uB);
  }
  // データの外周：場面の外の平らな面（雲の計算の側で描く海と陸）と同じ色へ移る。直線の境目を作らない
  if (wk < 0.999) col = mix(mix(seaC(xz, V, dist), landFlat(lw, fwl), smoothstep(0.42, 0.58, lw)), col, wk);
  // 一本の線（上から見た幕）。画面上で細すぎないよう、太さに下限を置く。波が出ると暁色に変わってほどける
  // 見せ場（uShow）：白い芯と冷たい光の暈で太く、海岸から海岸まで（両端は海へ少しはみ出す）。中央から両岸へ光の脈が2秒ごとに走る
  float px = fwidth(dz), sw = uShow, sw1 = min(sw, 1.0);
  float cw = min(max(0.0045 * (1.0 + 2.6 * sw), px * (1.3 + 3.4 * sw)), 0.05);
  float alive = uCut * (1.0 - smoothstep(0.08, 0.32, uD));
  float core = exp(-ad * ad / (cw * cw)), halo = exp(-ad / clamp(px * (5.0 + 9.0 * sw), 0.02 + 0.05 * sw, 0.15));
  float run = 0.75 + 0.25 * sin(xz.x * 46.0 - uTime * 7.0);
  float xc = (uBX.x + uBX.y) * 0.5, hl = (uBX.y - uBX.x) * 0.5 + 0.14, ph = fract(uTime * 0.5);
  float pulseL = exp(-pow((abs(xz.x - xc) - ph * hl) / 0.06, 2.0)) * (1.0 - 0.6 * ph);
  vec3 sc = mix(COLD, AKA * 1.3, clamp(max(smoothstep(0.35, 0.8, st), uD * 6.0), 0.0, 1.0));
  sc = mix(sc, vec3(1.15), 0.5 * sw1 * (1.0 - clamp(uD * 6.0, 0.0, 1.0)));
  float ext = mix(inB(xz.x), smoothstep(uBX.x - 0.15, uBX.x + 0.02, xz.x) * smoothstep(uBX.y + 0.15, uBX.y - 0.02, xz.x), sw1);
  col += (sc * core * (1.25 + 0.9 * sw) * (run + 1.8 * pulseL * sw1) + COLD * halo * (0.08 + 0.16 * sw)) * ext * mix(smoothstep(-200.0, 0.0, m), 1.0, sw1) * alive * mix(0.45, 1.0, max(nearK, sw1));
  // A：幕の足元の強い光の筋。幕の両端を越えて、左右の地平まで延びる
  { float fw = clamp(px * 1.5, 0.003, 0.012); col += COLD * uFoot * (exp(-ad * ad / (fw * fw)) * 2.4 + exp(-ad / clamp(px * 7.0, 0.025, 0.06)) * 0.22) * mix(1.0, 0.4, smoothstep(2.0, 10.0, dist)) * (1.0 - uB); }
  col += vec3(1.0, 0.8, 0.55) * exp(-abs(arrive + jit * 0.45) * 9.0) * step(0.0005, uD) * 0.45 * (m > 0.0 ? 1.0 : 0.25) * max(uB, 0.4);
  col += saiRings(xz);
  // 白磁に墨：灯から広がる円の内側では、同じ地形を墨の線と濃淡で描く
  float mk = inkMask();
  if (mk > 0.001) {
    vec3 ink;
    if (m > 0.0) { float lam = clamp(dot(n, normalize(vec3(-0.5, 0.6, 0.6))), 0.0, 1.0); float wash = (1.0 - lam) * smoothstep(0.0, 0.35, 1.0 - n.y) * 0.5; ink = mix(PORC, SUMI, clamp(wash + (l1 * 0.40 + l5 * 0.75) * mix(0.55, 1.0, max(pen, uJP)), 0.0, 0.93) * wk); }
    else { float coast = 1.0 - smoothstep(0.0, fwidth(m) * 1.6, abs(m)); ink = mix(PORC * vec3(0.955, 0.975, 0.99), SUMI, coast * 0.75 * wk); }
    col = mix(col, mix(ink, PORC, smoothstep(5.0, 22.0, dist) * 0.7), mk);
  }
  o = vec4(col, dist);
}`,de=P+F+`in vec2 vUv; out vec4 o;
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
  if (uMist > 0.002) { float lg = tHL(uvOf(p.xz), 6.5).g; d *= mix(1.0, smoothstep(0.05 + 0.8 * yn, 0.3 + 0.68 * yn, lg) * inMap(p.xz), min(1.0, uMist * 1.6)); } // 霧は半島の地表から立つ。高い所ほど内陸に寄せ、縁を崖でなく斜面にする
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
    vec2 wp = ro.xz + rd.xz * dist; float we = max(max(smoothstep(6.5, 11.0, wp.y), smoothstep(-6.8, -9.5, wp.y)), max(smoothstep(-7.5, -11.5, wp.x), smoothstep(12.5, 15.5, wp.x))); col = mix(col, hz * mix(0.7, 0.8, uDawn), we); }
  // 幕との交点
  float tc = -1.0; if (uWall > 0.002) { float t = (borderZ(ro.x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); for (int i = 0; i < 4; i++) { float x = ro.x + rd.x * t; t = (borderZ(x) - ro.z) / (abs(rd.z) > 1e-4 ? rd.z : 1e-4); } vec3 pc = ro + rd * t; if (t > 0.0 && pc.y > 0.0 && pc.y < WALL_H * 1.5 * uRise && pc.x > WX0 && pc.x < WX1 && (uB < 0.5 || abs(pc.z - borderZ(pc.x)) < 0.02)) tc = t; } // 上から見るとき、線の端の急な所では交点が定まらないので描かない
  float jit = hash21(gl_FragCoord.xy + fract(uTime) * 61.0);
  float tA = (uC0 - ro.y) / rd.y, tB = (uC1 - ro.y) / rd.y; float t0 = max(0.0, min(tA, tB)), t1 = min(min(dist, uFar), max(tA, tB));
  vec3 acc = vec3(0.0); float T = 1.0; bool wallDone = tc < 0.0 || tc > dist;
  vec3 wallC = vec3(0.0); float wallA = 0.0;
  if (!wallDone) {
    vec3 pc = ro + rd * tc; float y = pc.y, xe = wallX(pc.x) * mix(1.0, smoothstep(uBX.x - 0.1, uBX.x + 0.06, pc.x) * smoothstep(uBX.y + 0.1, uBX.y - 0.06, pc.x), uB);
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
    wallC = COLD * base * pat * alive * 2.1 + AKA * vec3(1.3, 1.0, 0.8) * rim * 1.7 * xe * uWall * smoothstep(1.2, 0.6, yr);
    wallA = clamp(alive * (0.30 + 0.70 * exp(-y * 5.0)) * smoothstep(1.0, 0.5, yr) * 0.94, 0.0, 1.0) * (1.0 - 0.9 * uB); // 上から見た薄い幕は光だけ（下を暗くしない）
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
        if (uMist > 0.002) { float pg = tH(uvOf(p.xz)).g * inMap(p.xz); c = mix(c, vec3(1.0, 0.55, 0.20) * (0.10 + 0.9 * lit) * (1.2 - 0.6 * yn) * mix(0.30, 1.25, pg) + vec3(0.06, 0.06, 0.13), uMist); }
        float dw = p.z - borderZ(p.x); c += COLD * uWall * mix(0.3, 1.0, wallX(p.x)) * (exp(-abs(dw) * 3.5) * 1.25 + exp(-abs(dw) * 0.8) * mix(0.34, 0.9, uBillow)) * (0.4 + 0.9 * lit) * mix(1.0, 1.5 - 1.1 * yn, uBillow) / (1.0 + 3.0 * (thick - 0.038)); // 幕の光が雲を内側から照らす（雲海への照り返し）
        c += COLD * uFoot * exp(-abs(dw) * 22.0) * (0.25 + 0.75 * (1.0 - yn)) * 1.1; // 足元の光の筋が雲の下から透ける
        c += AKA * touchAt(p.xz, 0.03) * 0.3 * (1.0 - 0.9 * uDawn);
        c += COLD * max(uWall * smoothstep(1.0, 0.4, uRise), uCut) * inB(p.x) * exp(-abs(dw) * 45.0) * 1.6; // 上から見た幕＝雲の上の一本の線
        // 雲の濃淡の等しい所が光る線になる（雲の面に乗る。雲が薄れると、同じ線が地表に残る）
        if (uStripe > 0.002) { float mm = tHL(uvOf(p.xz), 1.0).r; float cf = mix(cfield(p.xz), mm > 0.0 ? mm / 100.0 : mm / 250.0, uMorph), fr = abs(fract(cf - 0.5) - 0.5), fr5 = abs(fract(cf / 5.0 - 0.5) - 0.5) * 5.0; float wd = 0.010 + 0.011 * t; c += vec3(0.42, 0.62, 1.0) * (smoothstep(wd, 0.0, fr) * 0.75 + smoothstep(wd * 1.7, 0.0, fr5) * 1.3) * uStripe * 1.25 * (1.0 - 0.85 * uMorph) * (1.0 - smoothstep(9.0, 16.0, t)); }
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
}`,et=`precision highp float; in vec4 vC; in float vDist; out vec4 o; uniform sampler2D tScene; uniform vec2 uRes; uniform float uPtK, uSK; uniform vec4 uSR;
void main(){ vec2 d = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(d)); a *= a; float sd = texture(tScene, gl_FragCoord.xy / uRes).a; if (vDist > sd + 0.02) discard;
  float sh = 0.0; if (uSK > 0.001) { vec2 uv = gl_FragCoord.xy / uRes, q = max(uSR.xy - uv, uv - uSR.zw); sh = (1.0 - smoothstep(-0.01, 0.05, max(q.x, q.y))) * uSK; } // 見出しの四角の中は粒の光も抑える
  o = vec4(vC.rgb * a * vC.a * uPtK * (1.0 - 0.8 * sh), 1.0); }`,tt=P+`in vec4 aSeed; uniform mat4 uVP; uniform float uSparkK; out vec4 vC; out float vDist;
void main(){
  vec2 xz = vec2(mix(-2.6, 2.6, aSeed.x), mix(-5.0, 4.4, aSeed.y)); vec2 rh = tHL(uvOf(xz), 0.0).rg; float m = rh.x;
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
}`,nt=P+`in vec4 aSeed; uniform mat4 uVP; uniform sampler2D uPath; uniform float uSWall, uGate, uRow, uKind, uPK; out vec4 vC; out float vDist;
void main(){
  float dir = aSeed.w < 0.5 ? 1.0 : -1.0; if (uKind > 0.5) dir = 1.0;
  float s = fract(aSeed.x + dir * uTime * (0.012 + aSeed.z * 0.016) * mix(0.7, 2.0, uKind)); // 山の粒はゆっくり
  float sClosed = aSeed.w < 0.5 ? s * uSWall : uSWall + (1.0 - s) * (1.0 - uSWall); float sv = mix(sClosed, s, max(uGate, uKind));
  float near = (1.0 - smoothstep(0.0, 0.035, abs(sv - uSWall))) * (1.0 - uKind);
  vec2 xz = hl(texture(uPath, vec2(sv, uRow))); vec2 t2 = hl(texture(uPath, vec2(sv + 0.004, uRow))) - xz; vec2 nr = normalize(vec2(-t2.y, t2.x) + 1e-6);
  float lat = aSeed.y - 0.5; xz += nr * lat * abs(lat) * 4.0 * (0.016 + 0.03 * near * (1.0 - uGate)) * (1.0 - 0.7 * uKind); // 山は太くやわらかい帯
  vec3 p = vec3(xz.x, hOf(xz) + 0.0035 * uYS + 0.006 * near * (1.0 - uGate) * aSeed.z, xz.y);
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  float tw = 0.6 + 0.4 * sin(uTime * 4.0 + aSeed.x * 200.0);
  gl_PointSize = clamp((1.6 + 3.0 * aSeed.z) * mix(1.3, 1.0, uKind) * uRes.y / 900.0 / max(vDist, 0.04) * mix(0.3, 1.3, smoothstep(0.5, 3.0, vDist)), 1.5, 22.0);
  vec3 c = mix(mix(vec3(1.0, 0.62, 0.26), vec3(1.0, 0.86, 0.6), aSeed.z), vec3(0.55, 0.85, 1.0), uKind * (1.0 - uGoldA) * (1.0 - smoothstep(0.2, 0.6, uD)));
  vC = vec4(c * (1.5 + 2.5 * near * (1.0 - uGate) + 1.2 * uGate) * tw * mix(1.0, 0.45, smoothstep(1.0, 6.0, vDist)) * mix(1.0, 0.3, uKind) * uPK, 1.0);
}`,rt=P+`in vec4 aSeed; uniform mat4 uVP; uniform vec3 uArcTo; uniform float uArcK; out vec4 vC; out float vDist;
void main(){
  float mover = step(0.72, aSeed.y); float dir = aSeed.w < 0.5 ? 1.0 : -1.0;
  float s = mix(aSeed.x, fract(aSeed.x + dir * uTime * (0.035 + 0.03 * aSeed.z)), mover);
  vec3 p = mix(uSai, uArcTo, s); p.y += sin(s * 3.14159) * 1.15 + 0.01; p += (hash33(aSeed.xyz * 71.0) - 0.5) * 0.012 * mover;
  gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  gl_PointSize = clamp(mix(1.3, 2.2 + 2.6 * aSeed.z, mover) * uRes.y / 900.0 * (0.6 + 1.2 / max(vDist, 0.5)), 1.2, 9.0);
  vC = vec4(mix(vec3(1.0, 0.66, 0.36) * 0.35, vec3(1.0, 0.80, 0.52) * 0.95, mover), uArcK * smoothstep(0.0, 0.04, s) * smoothstep(1.0, 0.96, s));
  if (uArcK < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`,I=P+`in vec2 aRS; uniform mat4 uVP; uniform sampler2D uRoad; uniform float uRoadW, uRoadLift; out float vS, vSide, vDist;
vec4 clipAt(float s){ vec2 q = hl(texture(uRoad, vec2(s, 0.5))); return uVP * vec4(q.x, hOf(q) + uRoadLift, q.y, 1.0); }
void main(){
  float s = aRS.x, e = 1.5 / 1023.0; vec2 xz = hl(texture(uRoad, vec2(s, 0.5))); vec3 p = vec3(xz.x, hOf(xz) + uRoadLift, xz.y);
  vec4 c = uVP * vec4(p, 1.0), ca = clipAt(max(s - e, 0.0)), cb = clipAt(min(s + e, 1.0));
  float asp = uRes.x / uRes.y; vec2 sa = ca.xy / max(ca.w, 1e-4), sb = cb.xy / max(cb.w, 1e-4), dir = normalize((sb - sa) * vec2(asp, 1.0) + 1e-6);
  c.xy += vec2(-dir.y, dir.x) / vec2(asp, 1.0) * aRS.y * uRoadW * 2.0 / uRes.y * c.w;
  gl_Position = c; vS = s; vSide = aRS.y; vDist = length(p - uCam);
  if (min(c.w, min(ca.w, cb.w)) < 0.02) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); // カメラの後ろ・すぐ前の点は描かない（帯が画面いっぱいに広がらないように）
}`,it=P+F+`in float vS, vSide, vDist; out vec4 o;
uniform float uRoadL, uRoadSB, uRoadRev, uRoadK, uRoadT, uRoadV, uRoadGate, uRoadPile, uRoadCalm;
// 光の列は尾を引く短い光（進む向きが分かる形）。点線に見えないよう、線路そのものは途切れずに光らせておく
float comet(float f, float aa){ float c = smoothstep(1.0, 0.95, f) * exp(-(1.0 - f) / 0.14); return mix(0.13, c, aa); }
void main(){
  float d = vS * uRoadL, q = d - uRoadSB * uRoadL, aq = abs(q);
  float r = abs(vSide), rails = exp(-pow((r - 0.55) / 0.2, 2.0)) + 0.25 * exp(-r * r / 0.05);
  // 分断の間：光の列は両側から線へ向かって走り、線の前で詰まって止まる（溜まる）
  float phC = sqrt(aq * 560.0), aaC = 1.0 - smoothstep(0.2, 0.55, fwidth(phC));
  float closedP = comet(1.0 - fract(phC + uTime * 5.0), aaC);
  float pile = exp(-aq / 0.07) * (0.6 + 1.6 * uRoadPile);
  float gap = mix(smoothstep(0.022, 0.04, aq), 1.0, uRoadGate);
  // つながった後：等間隔の短い光の列が両方向に速く流れる
  float phO = d / 0.2, aaO = 1.0 - smoothstep(0.2, 0.55, fwidth(phO));
  float openP = max(comet(fract(phO - uTime * 3.0), aaO), comet(1.0 - fract(phO + uTime * 3.0 + 0.5), aaO));
  // 消える瞬間：最初の光が釜山と新義州の両方から同時に、端から端まで走り抜ける
  float reached = 0.0, head = 0.0;
  if (uRoadT >= 0.0) { float hA = uRoadT * uRoadV, hB = uRoadL - hA, fade = 1.0 - smoothstep(uRoadL / uRoadV, uRoadL / uRoadV + 1.2, uRoadT);
    reached = max(1.0 - smoothstep(hA - 0.06, hA, d), smoothstep(hB, hB + 0.06, d));
    head = (exp(-pow((d - hA) / 0.05, 2.0)) + exp(-pow((d - hB) / 0.05, 2.0))) * 6.0 * fade + (step(d, hA) * exp(-(hA - d) / 0.5) + step(hB, d) * exp(-(d - hB) / 0.5)) * 1.3 * fade; }
  // 消えた直後（横から近くで見る場面）は、走り抜ける光のあとの道を暗く金色に沈める（横一文字の白線が新しい境界線に見えないように）
  float calm = mix(1.0, uRoadCalm, reached);
  float pat = mix(closedP * gap + pile * gap, openP * 0.6, reached) * calm + head;
  // 段2：道の線が南北の端から現れる（線で止まる）
  float rev = uRoadRev >= 0.999 ? 1.0 : max(1.0 - smoothstep(uRoadRev * uRoadSB - 0.01, uRoadRev * uRoadSB, vS), smoothstep(1.0 - uRoadRev * (1.0 - uRoadSB), 1.0 - uRoadRev * (1.0 - uRoadSB) + 0.01, vS));
  vec3 c = mix(vec3(1.0, 0.70, 0.40), vec3(1.0, 0.90, 0.72), calm) * rails * (mix(0.5, 0.32, reached) * calm + 1.3 * pat) * rev * uRoadK * mix(1.0, 0.5, smoothstep(2.0, 12.0, vDist)) * (1.0 - inkMask()) * (1.0 - 0.8 * shadeIn());
  o = vec4(c, 0.0);
}`,at=P+`in vec2 aC; uniform mat4 uVP; uniform float uCityK; out vec4 vC; out float vDist;
void main(){ vec3 p = vec3(aC.x, hOf(aC) + 0.006 * uYS, aC.y); gl_Position = uVP * vec4(p, 1.0); vDist = length(p - uCam);
  gl_PointSize = clamp(9.0 * uRes.y / 900.0 * (0.85 + 0.15 * sin(uTime * 1.7 + aC.x * 9.0)), 3.0, 22.0);
  vC = vec4(vec3(1.0, 0.94, 0.82) * 2.4, uCityK); if (uCityK < 0.003) gl_Position = vec4(2.0, 2.0, 2.0, 1.0); }`;function ot(e,t){let n=performance.now(),r=new Float32Array(e.w*e.h);for(let t=0;t<e.w*e.h;t++)r[t]=e.maskAt(t)/255;let i=L(re(e.el,r,e.w,e.h));return y(`${t} 半精度と縮小版（${e.w}×${e.h}）`,n),i}function L(t){let n=new m(t[0].data,t[0].width,t[0].height,s,u);return n.mipmaps=t,n.colorSpace=``,n.generateMipmaps=!1,n.minFilter=e,n.magFilter=x,n.wrapS=n.wrapT=k,n.needsUpdate=!0,n}function st(e,t){return new Promise((n,r)=>{let i=performance.now(),a=()=>C(e).then(e=>n({t:e,tex:ot(e,t)}),r),o;try{if(typeof OffscreenCanvas>`u`)throw Error(`OffscreenCanvas が無い`);o=new Worker(new URL(`/saitama-preview/_astro/terrain.worker-TL54MQhW.js`,``+import.meta.url),{type:`module`})}catch{a();return}o.onmessage=e=>{o.terminate();let r=e.data;if(r.error){a();return}let s=L(r.mips);y(`${t} 別の糸で（取得 ${Math.round(r.ms[0])}・展開 ${Math.round(r.ms[1])}・半精度 ${Math.round(r.ms[2])}ms、${r.w}×${r.h}）`,i),n({t:v(r.w,r.h,r.px,r.el),tex:s})},o.onerror=()=>{o.terminate(),a()},o.postMessage({url:e})})}function ct(){let e=new m(new Uint16Array([0,0]),1,1,s,u);return e.colorSpace=``,e.needsUpdate=!0,e}async function lt(e){let{w:n,h:r,data:i}=await O(e),a=new Uint8Array(n*r);for(let e=0;e<a.length;e++)a[e]=i[e*4];let o=new m(a,n,r,c,t);return o.minFilter=o.magFilter=x,o.wrapS=o.wrapT=k,o.needsUpdate=!0,o}function R(e,t,n,r,i,a){let o=new Float32Array(e),s=Math.round(e*a),c=e-s,l=r-t,u=n-i,d=Math.round(c*l/(l+u));for(let a=0;a<e;a++)o[a]=a<d?b(t,r,a/d):a<d+s?b(r,i,(a-d)/s):b(i,n,(a-d-s)/Math.max(1,e-1-d-s));return o}async function z(e,i,s,u){let{renderer:v,terrain:y,mobile:T}=e,O=new d(60,1,.005,80),re=new te,P=await lt(i),F=new Uint8Array(24576),L=new m(F,256,96,c,t);L.minFilter=L.magFilter=x,L.wrapS=L.wrapT=k,L.needsUpdate=!0;let z=w.border,B=new Uint8Array(256),V=new m(B,256,1,c,t);V.minFilter=V.magFilter=x,V.wrapS=V.wrapT=k,V.needsUpdate=!0;let ut=_(w.ridge),H=.5;{let e=1e9;for(let t=0;t<=1e3;t++){let[n,r]=ut.at(t/1e3),i=Math.abs(r-E(n));i<e&&(e=i,H=t/1e3)}}let dt=new o(-.18,.05,E(-.18)),en=_(M.pts,1024),tn=.4;for(let e=1,t=NaN;e<=4e3;e++){let[n,r]=en.at(e/4e3);if(n<z.x0-.01||n>z.x1){t=NaN;continue}let i=r-E(n);if(t>0&&i<=0){tn=e/4e3;break}t=i}let nn=en.at(tn)[0],rn=new o(nn,y.height(nn,en.at(tn)[1])+.02,en.at(tn)[1]),U={uH:{value:ot(y,e.fineUrl?`半島（粗い版）`:`半島`)},uHSize:{value:new g(y.w,y.h)},uH0:{value:ct()},uHF:{value:1},uHL:{value:e.fineUrl?e.fineUrl.includes(`15s`)?2:1:0},uH0L:{value:0},uJpOn:{value:0},uMap:{value:new h(-4.75*D,-5.5,9.5*D,11)},uJP:{value:0},uBillow:{value:0},uLift:{value:0},uLC:{value:e.post.liftCenter},uBorder:{value:e.border},uBX:{value:new g(z.x0,z.x1)},uN:{value:e.noise},uTrail:{value:L},uStitch:{value:V},uLand:{value:P},uCam:{value:new o},uSun:{value:new o(.9,.1,-.4).normalize()},uMoon:{value:new o(.52,.4,-.75).normalize()},uSai:{value:ce},uTime:{value:0},uDawn:{value:0},uD:{value:0},uSeedX:{value:-.18},uYS:{value:1},uB:{value:0},uMorph:{value:0},uGoldA:{value:0},uWall:{value:1},uRise:{value:1},uC0:{value:.006},uC1:{value:.05},uCov:{value:.3},uStripe:{value:0},uMist:{value:0},uMoonK:{value:1},uCut:{value:0},uSaiK:{value:0},uLineK:{value:1},uHazeK:{value:1},uTouch:{value:Array.from({length:4},()=>new h(0,0,0,-99))},uVP:{value:re},uRes:{value:new g(1,1)},tScene:{value:null},uPtK:{value:1},uHJ:{value:ct()},uHW:{value:ct()},uMapJ:{value:se},uMapW:{value:N},uWideOn:{value:0},uShow:{value:0},uBeat:{value:0},uBeatK:{value:0},uUnify:{value:0},uFoot:{value:0},uSR:{value:e.post.shadeRect},uSK:{value:0}},W=T?600:1200,G=T?740:1460,an=-4.75*D,on=4.75*D,sn=R(W,an,on,-2.2,2.2,.72),cn=R(G,-5.5,5.5,-4.7,4.3,.84),ln=new Float32Array(W*G*2),un=0;for(let e=0;e<G;e++)for(let t=0;t<W;t++)ln[un++]=sn[t],ln[un++]=cn[e];let dn=new p(ln,2),er=new j({glslVersion:r,vertexShader:le,fragmentShader:ue,uniforms:U}),tr=new f,nr=(T?[1,2,4]:[1,3,6]).map(e=>{let t=[],r=[];for(let n=0;n<W-1;n+=e)t.push(n);t.push(W-1);for(let t=0;t<G-1;t+=e)r.push(t);r.push(G-1);let i=new Uint32Array((t.length-1)*(r.length-1)*6),a=0;for(let e=0;e<r.length-1;e++)for(let n=0;n<t.length-1;n++){let o=r[e]*W+t[n],s=r[e]*W+t[n+1],c=r[e+1]*W+t[n],l=r[e+1]*W+t[n+1];i[a++]=o,i[a++]=c,i[a++]=s,i[a++]=s,i[a++]=c,i[a++]=l}let o=new n;o.setAttribute(`aXZ`,dn),o.setIndex(new p(i,1));let s=new l(o,er);return s.frustumCulled=!1,tr.add(s),s}),rr=(e,t,r,i,a,o,s)=>{let c=new Float32Array(a*o*2),l=[],u=0;for(let n=0;n<o;n++)for(let s=0;s<a;s++)c[u++]=b(e,t,s/(a-1)),c[u++]=b(r,i,n/(o-1));for(let n=0;n<o-1;n++)for(let c=0;c<a-1;c++){if(s&&s(b(e,t,(c+.5)/(a-1)),b(r,i,(n+.5)/(o-1))))continue;let u=n*a+c;l.push(u,u+a,u+1,u+1,u+a,u+a+1)}let d=new n;return d.setAttribute(`aXZ`,new p(c,2)),d.setIndex(new p(new Uint32Array(l),1)),d},ir=e=>new j({glslVersion:r,vertexShader:le,fragmentShader:ue,uniforms:U,polygonOffset:!0,polygonOffsetFactor:e,polygonOffsetUnits:e*2}),ar=null,or=-1;if(s){let t=s.replace(`terrain-jp.png`,T?`terrain-jp-60s.png`:`terrain-jp.png`);e.fineUrl?st(t,`日本側`).then(({tex:e})=>{U.uHJ.value=e,or=performance.now()}).catch(()=>{}):(U.uHJ.value=ot(await C(t),`日本側`),U.uJpOn.value=1),ar=new l(rr(4.72*D,14.25*D,-4,8,T?300:560,T?340:640),ir(1)),ar.frustumCulled=!1,ar.renderOrder=1,tr.add(ar)}let sr=N.x,cr=N.x+N.z,lr=N.y,ur=N.y+N.w,dr=T?310:620,ei=T?180:360,ti=(cr-sr)/(dr-1),ni=(ur-lr)/(ei-1),ri=(e,t,n,r,i,a)=>e>n+ti*1.5&&e<r-ti*1.5&&t>i+ni*1.5&&t<a-ni*1.5,ii=new l(rr(sr,cr,lr,ur,dr,ei,(e,t)=>ri(e,t,an,on,-5.5,5.5)||!!s&&ri(e,t,4.72*D,14.25*D,-4,8)),ir(2));ii.frustumCulled=!1,ii.renderOrder=2,tr.add(ii),u&&st(u.replace(`terrain-wide.png`,T?`terrain-wide-4m.png`:`terrain-wide.png`),`広域`).then(({tex:e})=>{U.uHW.value=e,nl=performance.now()}).catch(()=>{});let ai=y,oi=-1;e.fineUrl&&st(e.fineUrl,`半島（細かい版）`).then(({t:e,tex:t})=>{U.uH0.value=U.uH.value,U.uH0L.value=U.uHL.value,U.uH.value=t,U.uHSize.value.set(e.w,e.h),U.uHL.value=0,U.uHF.value=0,ai=e,es=uo(e),rn.y=e.height(rn.x,rn.z)+.02,oi=performance.now()}).catch(()=>{});let si=1024,ci=new Float32Array(si*4),li=new Uint32Array(6138);for(let e=0;e<si;e++)ci.set([e/1023,-1,e/1023,1],e*4);for(let e=0;e<1023;e++)li.set([e*2,e*2+2,e*2+1,e*2+1,e*2+2,e*2+3],e*6);let ui=0;for(let e=1;e<M.pts.length;e++)ui+=Math.hypot(M.pts[e][0]-M.pts[e-1][0],M.pts[e][1]-M.pts[e-1][1]);let K={uRoad:{value:en.tex},uRoadW:{value:2.5},uRoadLift:{value:.004},uRoadL:{value:ui},uRoadSB:{value:tn},uRoadRev:{value:1},uRoadK:{value:1},uRoadT:{value:-1},uRoadV:{value:ui/2.6},uRoadGate:{value:0},uRoadPile:{value:0},uRoadCalm:{value:1}},di=new n;di.setAttribute(`aRS`,new p(ci,2)),di.setIndex(new p(li,1));let ea=new l(di,new j({glslVersion:r,vertexShader:I,fragmentShader:it,uniforms:{...U,...K},transparent:!0,depthTest:!0,depthWrite:!1,blending:5,blendEquation:100,blendSrc:201,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));ea.frustumCulled=!1,ea.renderOrder=5,tr.add(ea);let ta={uRight:{value:new o},uUp:{value:new o},uFwd:{value:new o},uTanAsp:{value:new g},uSteps:{value:Number(new URLSearchParams(location.search).get(`steps`))||(T?20:40)},uFar:{value:9},uSeg:{value:new h},uSegK:{value:0},uSaiS:{value:new o},uSoft:{value:0}},na=new ee(de,{...U,...ta}),ra=(e,t)=>{let r=new Float32Array(e*4),i=t;for(let e=0;e<r.length;e++)i=i*1664525+0x3c6ef35f>>>0,r[e]=i/4294967296;let a=new n;return a.setAttribute(`aSeed`,new p(r,4)),a.setDrawRange(0,e),a},ia=(e,t,n,i=987654321)=>{let o=new a(ra(e,i),new j({glslVersion:r,vertexShader:t,fragmentShader:et,uniforms:{...U,...n},blending:2,depthTest:!1,depthWrite:!1,transparent:!0}));return o.frustumCulled=!1,o},aa={uSparkK:{value:0}},oa={uPath:{value:ut.tex},uSWall:{value:H},uGate:{value:1},uRow:{value:.5},uKind:{value:0},uPK:{value:1}},sa={uArcTo:{value:rn},uArcK:{value:0}},ca=T?1e5:2e5,la=T?12e3:3e4,ua=ia(ca,tt,aa,24681357),da=ia(la,nt,oa),eo=ia(T?2600:6e3,rt,sa,1357911),to={uCityK:{value:0}},no=new n;no.setAttribute(`aC`,new p(new Float32Array(M.cities.flat()),2));let ro=new a(no,new j({glslVersion:r,vertexShader:at,fragmentShader:et,uniforms:{...U,...to},blending:2,depthTest:!1,depthWrite:!1,transparent:!0}));ro.frustumCulled=!1;let io=new f;io.add(ua,da,eo,ro);for(let e of w.rivers){let t=_(e,256);io.add(ia(T?1500:4e3,nt,{uPath:{value:t.tex},uSWall:{value:2},uGate:{value:1},uRow:{value:.5},uKind:{value:1},uPK:{value:1}},55511+e.length))}let ao=[[-.5,5.3],[-.3,4],[-.05,2.9],[.4,2.1],[.72,1.35],[.5,.75],[.05,.32],[-.18,E(-.18)],[-.2,-.85],[-.02,-1.7],[.25,-2.7]],oo=(e,t,n,r,i)=>.5*(2*t+(-e+n)*i+(2*e-5*t+4*n-r)*i*i+(-e+3*t-3*n+r)*i*i*i),so=new Float32Array(500),co=new Float32Array(500),lo;for(let e=0;e<500;e++){let t=e/499*(ao.length-1),n=Math.min(ao.length-2,Math.floor(t)),r=t-n,i=e=>ao[Math.max(0,Math.min(ao.length-1,e))];so[e]=oo(i(n-1)[0],i(n)[0],i(n+1)[0],i(n+2)[0],r),co[e]=oo(i(n-1)[1],i(n)[1],i(n+1)[1],i(n+2)[1],r)}function uo(e){let t=new Float32Array(500);for(let n=0;n<500;n++){let r=0;for(let t=-6;t<=14;t++){let i=Math.max(0,Math.min(499,n+t));for(let t of[-.03,0,.03])r=Math.max(r,e.height(so[i]+t,co[i]),e.height(so[i],co[i]+t))}t[n]=r+.058}for(let e=0;e<14;e++){let e=t.slice();for(let n=1;n<499;n++)t[n]=Math.max(e[n]*.5+(e[n-1]+e[n+1])*.25,e[n]-.004)}return t}lo=uo(y);let es=null,ts=(e,t)=>{let n=S(e)*499,r=Math.min(498,Math.floor(n)),i=n-r,a=b(lo[r],lo[r+1],i);return t.set(b(so[r],so[r+1],i),es?b(a,b(es[r],es[r+1],i),U.uHF.value):a,b(co[r],co[r+1],i))},ns=ne(2,2,!0),q=new o,J=new o,rs=new o,is=new o,as=new o,os=new o,Y=new o,X=new o,ss=new o,cs=new o,ls=new o,us=new o,ds=new g,Z=new g,ec=new h,tc=0,nc=0,rc=-1,ic=0,ac=0,oc=0,sc=-.18,cc=0,lc=-9,uc=!1,dc=0,Q=-1,el=-99,tl=0,$=null,nl=-1,rl=0,il=new URLSearchParams(location.search),al=e.still||scrollY>40||il.has(`p`);function ol(e,t){let n=Math.min(e,t)-.03,r=Math.max(e,t)+.03;for(let e=0;e<256;e++){let t=z.x0+(z.x1-z.x0)*e/255,i=Math.round(255*A(.03,0,Math.max(n-t,t-r,0)));i>B[e]&&(oc+=i-B[e],B[e]=i)}V.needsUpdate=!0}function sl(e,t,n){let r=(e-ae)/(oe-ae)*256,i=t/ie*96,a=n/(oe-ae)*256,o=n/ie*96*.9;for(let e=Math.max(0,Math.floor(i-o));e<=Math.min(95,Math.ceil(i+o));e++)for(let t=Math.max(0,Math.floor(r-a));t<=Math.min(255,Math.ceil(r+a));t++){let n=Math.hypot((t-r)/a,(e-i)/o),s=Math.round(255*A(1,.2,n)),c=e*256+t;s>F[c]&&(ac+=s-F[c],F[c]=s)}L.needsUpdate=!0,ol(e-n*.6,e+n*.6)}if(il.has(`holes`)){for(let e=0;e<=20;e++)sl(b(-.42,-.2,e/20),.07+.05*Math.sin(e*.5),.03+.02*Math.sin(e*1.3)**2);for(let e=0;e<=12;e++)sl(b(0,.14,e/12),.11-.004*e,.028)}let cl=(e,t)=>{ec.set(e.x,e.y,e.z,1).applyMatrix4(re);let n=Math.max(ec.w,1e-4);return t.set(ec.x/n*.5+.5,ec.y/n*.5+.5,ec.w)};return{resize(e,t){ns.dispose(),ns=ne(e,t,!0),U.uRes.value.set(e,t)},render(t,n){rc<0&&(rc=t.t);let r=al?99:t.t-rc,i=t.p,a=t.portrait,o=1-(1-S(r/3.1))**3,s=(1-o)**1.6,c=A(.284,.372,i)*(1-A(.6,.69,i)),l=A(.74,.885,i),u=A(.9,1,i),d=A(.268,.3,i)*(1-A(.335,.365,i)),f=A(.585,.625,i)*(1-A(.655,.7,i)),p=d;A(.335,.38,i)*(1-A(.583,.612,i));let m=A(.3,.322,i)*(1-A(.615,.645,i)),h=1+1.1*A(.3,.335,i)*(1-A(.615,.655,i)),g=A(.468,.62,i),_=A(.612,.645,i),y=A(.445,.53,i);Q<0||e.still?Q=y:Q+=Math.max(-t.dt*1.6,Math.min(t.dt*.42,y-Q)),Q>.004&&el<-50&&(el=t.t),Q<.002&&(el=-99);let ee=e.still?0:Math.exp(-(((t.t-el-.25)/.22)**2)),te=i<.25?b(0,.232,i/.25):b(.232,.273,A(.25,.288,i)),x=i<.45?b(0,.415,o)+te+.004*Math.sin(t.t*.23)*o:b(.6,.93,S((i-.585)/.3))+.003*Math.sin(t.t*.23);if(ts(x,q),ts(x+.055,J),q.y+=+s,J.y-=.045+s*.05,ts(x+.055+s*.5,Y),J.x=Y.x,J.z=Y.z,i<.45){let e=A(.52,.68,x)*(1-A(.7,.78,x));J.y+=e*.11,q.y+=e*.015}else q.y+=.012,J.y+=.012;let C=A(.385,.455,i),w=A(.47,.575,i);dc+=t.dt*(.03*A(.4,.44,i)+.04*C*(1-w))*(c>.01);let D=Math.max(1,.62/t.aspect),ne=(a?.05:.22)+dc+C*1.7+w*.9,k=(a?.02:.08)+.05*Math.sin(t.t*.21),j=k+Math.atan2(Math.sin(ne-k),Math.cos(ne-k))*A(.395,.445,i),M=b(b(.8,.5,C),.27,w),se=b(b(b(9.3,8.4,A(.4,.46,i))*D,2.35*Math.min(D,1.5),C**.8),8.5*D,w*w*(3-2*w));is.set(0,.1,b(.05,-.35,A(.4,.46,i))).lerp(dt,C*(1-w)),rs.set(is.x+Math.sin(j)*Math.cos(M)*se,is.y+Math.sin(M)*se,is.z+Math.cos(j)*Math.cos(M)*se),q.lerp(rs,c),J.lerp(is,c);let N=a?4.4:3.5,P=a?8.2:5,le=a?3.4:2.9,F=.968,ue=.249,de=u*u*(3-2*u);as.set(ce.x+F*N*(1-.12*de),P*(1-.08*de),ce.z+ue*N*(1-.12*de)),os.set(ce.x-F*le,0,ce.z-ue*le),q.lerp(as,l),J.lerp(os,l),q.y+=Math.sin(Math.PI*l)*.8;let et=b(b(a?84:62,a?46:38,c),a?62:50,l);tc+=((t.pointer.has?t.pointer.x:0)*b(.1,.04,c)-tc)*Math.min(1,t.dt*3),nc+=((t.pointer.has?t.pointer.y:0)*b(.05,.03,c)-nc)*Math.min(1,t.dt*3);let tt=us.lengthSq()>0?q.distanceTo(us)/Math.max(t.dt,.001):0;us.copy(q),ic+=(tt-ic)*Math.min(1,t.dt*6);let nt=(1-c)*(1-l),rt=Math.min(1,ic*.6)*.004*nt;q.x+=Math.sin(t.t*31)*rt,q.y+=Math.sin(t.t*37+1)*rt,O.fov=et,O.aspect=t.aspect,O.position.copy(q),O.up.set(0,1,0),O.lookAt(J),O.rotateY(-tc),O.rotateX(nc),O.updateProjectionMatrix(),O.updateMatrixWorld(),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse);let I=O.matrixWorld.elements;ss.set(I[0],I[1],I[2]),cs.set(I[4],I[5],I[6]),ls.set(-I[8],-I[9],-I[10]);let it=Math.tan(et*Math.PI/360),at=al?0:1-A(0,1.5,r),ot=i<.45?b(.044,b(.4,.075,A(.33,.368,i)),A(.268,.3,i)):.044,L=Math.min(Math.max(b(.044,1.02,at),ot,b(.044,.42,f)),Math.max(.044,q.y-.055));U.uBillow.value=Math.max(at,A(.268,.3,i)*(1-A(.335,.36,i)),f),U.uC1.value=L-g*.008*(1-p);let st=b(.36+g*.05+.34*A(.705,.775,i)-.3*f,b(.2,.1,p),Math.max(at,p));U.uCov.value=i>.33&&i<.45?b(.1,.82,S((i-.335)/.03)):i>=.45&&i<.65?b(.82,.36+g*.05,S((i-.583)/.062))-.3*f:st,U.uMoonK.value=2.2+2*at+1.6*d,U.uMist.value=f*.85,U.uStripe.value=A(.285,.31,i)*(1-A(.348,.37,i)),U.uPtK.value=(1-Math.max(at*.5,p)*.95)*(1-A(.915,.95,i));let lt=A(.335,.37,i)*(1+.5*A(.4,.455,i));if(U.uShow.value=lt,rl+=t.dt*(Math.PI*2)/b(2.4,1.1,A(.4,.455,i)),U.uBeat.value=rl%(Math.PI*200),U.uBeatK.value=A(.335,.37,i)*(1-A(.56,.6,i)),U.uUnify.value=A(.12,.6,Q),U.uFoot.value=1-A(.29,.33,i),U.uWall.value=Math.max(1-A(.315,.352,i),.32*A(.335,.37,i)*(1-A(.04,.3,Q))),U.uRise.value=(al?1:b(.3,1,1-(1-A(1,2.9,r))**2))*(1-.75*A(.3,.35,i)),U.uB.value=m,U.uYS.value=h,U.uMorph.value=i<.5?A(.328,.362,i):1,U.uGoldA.value=_,U.uCut.value=A(.31,.345,i)*(1-_),U.uDawn.value=g,U.uD.value=Q,U.uSeedX.value=sc,U.uTime.value=t.t,U.uCam.value.copy(q),U.uLineK.value=(1-.35*C*(1-w))*(1-.5*Math.min(1,lt)*(1-A(.1,.5,Q))),U.uJP.value=A(.72,.8,i),nl>0&&(U.uWideOn.value=S((performance.now()-nl)/1200)),or>0&&(U.uJpOn.value=S((performance.now()-or)/1200)),oi>0){let e=A(0,1,(performance.now()-oi)/1500);U.uHF.value=e,e>=1&&(oi=-1,U.uH0.value.dispose(),U.uH0.value=ct(),es&&=(lo=es,null))}U.uSK.value=e.post.shade*(1-e.post.lift),U.uSun.value.set(.9,.05+.2*g+.05*Math.sin(t.t*.05)*_,-.42+.06*Math.sin(t.t*.037)*_).normalize(),U.uSaiK.value=A(.7,.8,i),U.uHazeK.value=1-.78*l,ta.uSoft.value=l,ta.uFar.value=b(9,60,Math.max(l,A(1.2,3,q.y))),aa.uSparkK.value=1-A(.6,.66,i),sa.uArcK.value=A(.76,.86,i);let R=t.pointer,V=!1;if(R.has){if(X.copy(ls).addScaledVector(ss,R.x*it*t.aspect).addScaledVector(cs,R.y*it).normalize(),R.moved&&U.uWall.value>.6&&i<.29){let e=(E(q.x)-q.z)/(Math.abs(X.z)>1e-4?X.z:1e-4);for(let t=0;t<5;t++)e=(E(q.x+X.x*e)-q.z)/(Math.abs(X.z)>1e-4?X.z:1e-4);let t=q.x+X.x*e,n=q.y+X.y*e;if(e>0&&e<3.2&&t>ae&&t<oe&&n>ai.height(t,E(t))-.02&&n<ie){let r=b(.03,.085,S(e/2))*b(1.25,.55,S(R.speed*9))*(.45+.9*(.5+.5*Math.sin(t*41+Math.sin(n*67)*2.3))**1.6),i=Math.max(0,n);if($&&Math.hypot(t-$[0],i-$[1])<.6){let e=Math.ceil(Math.hypot(t-$[0],i-$[1])/(r*.5));for(let n=1;n<=e;n++)sl(b($[0],t,n/e),b($[1],i,n/e),r)}else sl(t,i,r);$=[t,i]}else $=null}let e=b(.03,.04*h,m),n=X.y<-.001?(e-q.y)/X.y:-1;if(n>0&&n<60){if(Z.set(q.x+X.x*n,q.z+X.z*n),V=!0,(R.moved||t.t-lc>.3)&&t.t-lc>.11&&(c>.2||n<5)&&(cc=(cc+1)%4,lc=t.t,U.uTouch.value[cc].set(Z.x,Z.y,1,t.t)),R.moved&&uc&&m>.9&&i>.33&&Q<.3){let e=ds.y-E(ds.x),t=Z.y-E(Z.x);(e*t<=0||Math.abs(t)<.02)&&Math.max(Z.x,ds.x)>z.x0-.03&&Math.min(Z.x,ds.x)<z.x1+.03&&ds.distanceTo(Z)<1.5&&ol(ds.x,Z.x)}R.moved&&(ds.copy(Z),uc=!0)}else R.moved&&(uc=!1)}if(oc>300&&Q<.01){let e=0,t=0;for(let n=0;n<256;n++)e+=B[n]*n,t+=B[n];sc=z.x0+e/Math.max(1,t)/255*(z.x1-z.x0)}oa.uGate.value=1,oa.uPK.value=1-.55*Math.min(1,lt)*(1-A(.1,.5,Q));let ut=Math.round((nn-z.x0)/(z.x1-z.x0)*255);K.uRoadGate.value+=(Math.max(A(.1,.45,Q),B[Math.max(0,Math.min(255,ut))]/255*.9)-K.uRoadGate.value)*Math.min(1,t.dt*3),K.uRoadT.value=Q>.004&&el>-50?t.t-el:-1,K.uRoadPile.value=A(.4,.46,i),K.uRoadRev.value=i<.32?1:A(.334,.358,i),K.uRoadCalm.value=1-.85*A(.45,.47,i)*(1-A(.6,.66,i)),K.uRoadK.value=(1-p*.9)*(1-A(.93,.97,i)),K.uRoadW.value=b(1.9,2.2,c)*t.h/900,K.uRoadLift.value=(.003+[0,.008,.024][q.y>3||l>.3?2:+(q.y>.5)])*h,to.uCityK.value=A(.338,.362,i)*(1-A(.93,.97,i));let H=e.sig;H.D=Q,H.wall=U.uWall.value*A(.04,.26,i)*(1-A(.3,.34,i)),H.wipe=ac,H.sew=oc,H.t=t.t,H.sai=U.uSaiK.value*b(.35,1,l),H.split=lt*(1-A(.05,.4,Q)),cl(ce,Y);let en=+(Y.z>.05);ta.uSaiS.value.set(Y.x,Y.y,U.uSaiK.value*en*b(.35,1,l)),tl+=((R.has&&V&&l>.6&&u<.5&&en?1:0)-tl)*Math.min(1,t.dt*4),V&&(X.set(Z.x,0,Z.y),cl(X,cs),ta.uSeg.value.set(cs.x,cs.y,Y.x,Y.y)),ta.uSegK.value=tl;let tn=A(.915,.985,i);e.post.lift=tn,e.post.liftInk=!0,U.uLift.value=tn,e.post.liftCenter.set(Y.x+(R.has?R.x*.05:0),Y.y+(R.has?R.y*.05:0));let rn=Math.min(2,e.quality);il.has(`steps`)||(ta.uSteps.value=(T?[22,18,14]:[40,30,22])[rn]);let W=[1,.55,.3][rn];ua.geometry.setDrawRange(0,Math.floor(ca*W)),da.geometry.setDrawRange(0,Math.floor(la*Math.max(W,.5)));let G=na.mat.uniforms;G.uRight.value.copy(ss),G.uUp.value.copy(cs.set(I[4],I[5],I[6])),G.uFwd.value.copy(ls),G.uTanAsp.value.set(it,t.aspect),v.setRenderTarget(ns),v.setClearColor(0,0),v.clear(!0,!0,!1);let an=v.getContext();an.clearBufferfv(an.COLOR,0,[0,0,0,1e3]);let on=q.y>3||l>.3?2:+(q.y>.5);nr.forEach((e,t)=>{e.visible=t===on&&!il.has(`noterr`)}),ar&&(ar.visible=q.y>1.2||i>.6),v.render(tr,O),U.tScene.value=ns.texture,na.render(v,n),v.render(io,O),e.post.blur=Math.min(.2,ic*.09*nt+.5*ic*.02*(1-nt))*(1-A(3.2,4.2,r)*.5)+.05*ee,e.post.aberration=(7e-4+.006*ee)/(1+6*e.post.blur)/(1+40*e.post.blur*(1-ee)),e.post.bloom=(.85+.25*Math.sin(Math.PI*S(Q))*(1-_))*(1-.35*C*(1-w)),e.post.exposure=(1-.35*A(.262,.285,i)*(1-A(.3,.325,i)))*b(1.15,.85,g)*(1+.5*s)*(1-.15*f)*(1-.22*Math.sin(Math.PI*S(Q))*(1-_))*(1-.15*C*(1-w))}}}export{z as t};