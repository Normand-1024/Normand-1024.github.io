//
//  Advanced example of "raymarching" where we can use 3D SDFs
//     to render an infinite terrain
//
// See 
//      map()       for adding our shapes
//      raymarch()  for testing the scene (replaces hit_plane..)
//      render_scene()    for coloring/lighting using our scene distance and position

uniform float fieldOfView; // [10., 100.]

uniform sampler2D u_light_tex1;
uniform sampler2D u_light_tex2;

vec3 grassCol = vec3(0.290, 0.556, 0.318); // (0.0, 0.5, 0.0) [0, 1]
vec3 skyCol2 = vec3(0.067, 0.283, 0.241); // (0.5, 0.2, 0.3) [0, 1]
vec3 skyHorizonCol = vec3(0.178, 0.143, 0.201); // (0.886, 0.986, 0.971) [0, 1]
vec3 skyCol1 = vec3(0.066, 0.081, 0.103); // (0.54, 0.709, 0.825) [0, 1]

#define ID_GROUND   1
#define ID_WATER    2
#define ID_TREES    3


struct SDF
{
  int id;
  float distance;
}/*-*/;
SDF map(vec3 p);

/// SDF functions
// https://iquilezles.org/articles/distfunctions/
float sdPlane( vec3 p, vec3 n, float h )
{
  // n must be normalized
  return dot(p,n) + h;
}  /*-*/
float sdBox( vec3 p, vec3 b )
{
    vec3 d = abs(p) - b;
    return min(max(d.x,max(d.y,d.z)),0.0) + length(max(d,0.0));
}/*-*/
float sdTorus( vec3 p, vec2 t )
{
  vec2 q = vec2(length(p.xz)-t.x,p.y);
  return length(q)-t.y;
}/*-*/
float sdSphere( vec3 p, float r )
{
  return length(p) - r;
}/*-*/
float sdCappedCylinder( vec3 p, float r, float h )
{
  vec2 d = abs(vec2(length(p.xz),p.y)) - vec2(r,h);
  return min(max(d.x,d.y),0.0) + length(max(d,0.0));
}/*-*/
float sdCone( vec3 p, vec2 c, float h )
{
  vec2 q = h*vec2(c.x/c.y,-1.0);
  vec2 w = vec2( length(p.xz), p.y );
  vec2 a = w - q*clamp( dot(w,q)/dot(q,q), 0.0, 1.0 );
  vec2 b = w - q*vec2( clamp( w.x/q.x, 0.0, 1.0 ), 1.0 );
  float k = sign( q.y );
  float d = min(dot( a, a ),dot(b, b));
  float s = max( k*(w.x*q.y-w.y*q.x),k*(w.y-q.y)  );
  return sqrt(d)*sign(s);
}/*-*/
float sdVerticalCapsule( vec3 p, float h, float r )
{
  p.y -= clamp( p.y, 0.0, h );
  return length( p ) - r;
}/*-*/

float opUnion( float a, float b )
{
  return min(a,b);
}/*-*/
SDF opUnion( SDF a, SDF b )
{
  return SDF(
    a.distance < b.distance ? a.id : b.id,
    opUnion(a.distance, b.distance)
  );
}/*-*/
float opSubtraction( float a, float b )
{
  return max(-a,b);
}/*-*/
SDF opSubtraction(SDF a, SDF b)
{
    int id = -a.distance > b.distance ? a.id : b.id;
    return SDF(id, opSubtraction(a.distance, b.distance));
}/*-*/
float opIntersection( float a, float b )
{
  return max(a,b);
}/*-*/
SDF opIntersection(SDF a, SDF b)
{
    int id = a.distance > b.distance ? a.id : b.id;
    return SDF(id, opIntersection(a.distance, b.distance));
}/*-*/
float opXor( float a, float b )
{
  return max(min(a,b),-max(a,b));
}/*-*/
SDF opXor(SDF a, SDF b)
{
    SDF outer = opUnion(a, b);
    SDF overlap = opIntersection(a, b);
    SDF cut = SDF(overlap.id, -overlap.distance);
    return opIntersection(outer, cut);
}/*-*/
float opSmoothUnion( float a, float b, float k )
{
    k *= 4.0;
    float h = max(k-abs(a-b),0.0);
    return min(a, b) - h*h*0.25/k;
}/*-*/
SDF opSmoothUnion(SDF a, SDF b, float k)
{
  return SDF(
    (a.distance < b.distance) ? a.id : b.id,
    opSmoothUnion(
    a.distance, b.distance, k)
  );
}/*-*/
float opSmoothSubtraction( float a, float b, float k )
{
  return -opSmoothUnion(a,-b,k);
}/*-*/
SDF opSmoothSubtraction(SDF a, SDF b, float k)
{
    float cutDistance = -a.distance;
    return SDF(
        cutDistance > b.distance ? a.id : b.id,
        opSmoothSubtraction(a.distance, b.distance, k)
    );
}/*-*/
float opSmoothIntersection( float a, float b, float k )
{
  return -opSmoothUnion(-a,-b,k);
}/*-*/
SDF opSmoothIntersection(SDF a, SDF b, float k)
{
    return SDF(
        a.distance > b.distance ? a.id : b.id,
        opSmoothIntersection(a.distance, b.distance, k)
    );
}  /*-*/

vec3 opRepetition( in vec3 p, in vec3 s, out vec2 cellxz )
{
  vec3 cell = s * round(p/s);
  cellxz = cell.xz;
  return p - cell;
}  /*-*/
vec3 opLimitedRepetition( in vec3 p, in float s, in vec3 l, out vec2 cellxz )
{
    vec3 cell = s * clamp(round(p/s), -l, l);
    cellxz = cell.xz;
    return p - cell;
}  /*-*/
SDF opLimitedRepetition(
    vec3 p, float spacing, vec3 limits,
    float radius, int id, out vec2 cellxz
)
{
    vec3 q = opLimitedRepetition(p, spacing, limits, cellxz);
    return SDF(id, sdSphere(q, radius));
}  /*-*/
/////

/// Noise
//https://github.com/stegu/webgl-noise
vec2 mod289(vec2 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}  /*-*/
vec3 mod289(vec3 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}  /*-*/
vec4 mod289(vec4 x) {
  return x - floor(x * (1.0 / 289.0)) * 289.0;
}  /*-*/
vec3 permute(vec3 x) {
  return mod289(((x*34.0)+10.0)*x);
}  /*-*/
vec4 permute(vec4 x) {
     return mod289(((x*34.0)+10.0)*x);
}  /*-*/
vec4 taylorInvSqrt(vec4 r)

{
  return 1.79284291400159 - 0.85373472095314 * r;
}  /*-*/
vec2 fade(vec2 t) {
  return t*t*t*(t*(t*6.0-15.0)+10.0);
}  /*-*/
// Classic Perlin noise
float cnoise(vec2 P)
{
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod289(Pi); // To avoid truncation effects in permutation
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;

  vec4 i = permute(permute(ix) + iy);

  vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0 ;
  vec4 gy = abs(gx) - 0.5 ;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;

  vec2 g00 = vec2(gx.x,gy.x);
  vec2 g10 = vec2(gx.y,gy.y);
  vec2 g01 = vec2(gx.z,gy.z);
  vec2 g11 = vec2(gx.w,gy.w);

  vec4 norm = taylorInvSqrt(vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11)));

  float n00 = norm.x * dot(g00, vec2(fx.x, fy.x));
  float n01 = norm.y * dot(g01, vec2(fx.z, fy.z));
  float n10 = norm.z * dot(g10, vec2(fx.y, fy.y));
  float n11 = norm.w * dot(g11, vec2(fx.w, fy.w));

  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
  return 2.3 * n_xy;
}  /*-*/
// Classic Perlin noise, periodic variant
float pnoise(vec2 P, vec2 rep)
{
  vec4 Pi = floor(P.xyxy) + vec4(0.0, 0.0, 1.0, 1.0);
  vec4 Pf = fract(P.xyxy) - vec4(0.0, 0.0, 1.0, 1.0);
  Pi = mod(Pi, rep.xyxy); // To create noise with explicit period
  Pi = mod289(Pi);        // To avoid truncation effects in permutation
  vec4 ix = Pi.xzxz;
  vec4 iy = Pi.yyww;
  vec4 fx = Pf.xzxz;
  vec4 fy = Pf.yyww;

  vec4 i = permute(permute(ix) + iy);

  vec4 gx = fract(i * (1.0 / 41.0)) * 2.0 - 1.0 ;
  vec4 gy = abs(gx) - 0.5 ;
  vec4 tx = floor(gx + 0.5);
  gx = gx - tx;

  vec2 g00 = vec2(gx.x,gy.x);
  vec2 g10 = vec2(gx.y,gy.y);
  vec2 g01 = vec2(gx.z,gy.z);
  vec2 g11 = vec2(gx.w,gy.w);

  vec4 norm = taylorInvSqrt(vec4(dot(g00, g00), dot(g01, g01), dot(g10, g10), dot(g11, g11)));

  float n00 = norm.x * dot(g00, vec2(fx.x, fy.x));
  float n01 = norm.y * dot(g01, vec2(fx.z, fy.z));
  float n10 = norm.z * dot(g10, vec2(fx.y, fy.y));
  float n11 = norm.w * dot(g11, vec2(fx.w, fy.w));

  vec2 fade_xy = fade(Pf.xy);
  vec2 n_x = mix(vec2(n00, n01), vec2(n10, n11), fade_xy.x);
  float n_xy = mix(n_x.x, n_x.y, fade_xy.y);
  return 2.3 * n_xy;
}  /*-*/
float snoise(vec2 v)
  {
  const vec4 C = vec4(0.211324865405187,  // (3.0-sqrt(3.0))/6.0
                      0.366025403784439,  // 0.5*(sqrt(3.0)-1.0)
                     -0.577350269189626,  // -1.0 + 2.0 * C.x
                      0.024390243902439); // 1.0 / 41.0
// First corner
  vec2 i  = floor(v + dot(v, C.yy) );
  vec2 x0 = v -   i + dot(i, C.xx);

// Other corners
  vec2 i1;
  //i1.x = step( x0.y, x0.x ); // x0.x > x0.y ? 1.0 : 0.0
  //i1.y = 1.0 - i1.x;
  i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  // x0 = x0 - 0.0 + 0.0 * C.xx ;
  // x1 = x0 - i1 + 1.0 * C.xx ;
  // x2 = x0 - 1.0 + 2.0 * C.xx ;
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;

// Permutations
  i = mod289(i); // Avoid truncation effects in permutation
  vec3 p = permute( permute( i.y + vec3(0.0, i1.y, 1.0 ))
		+ i.x + vec3(0.0, i1.x, 1.0 ));

  vec3 m = max(0.5 - vec3(dot(x0,x0), dot(x12.xy,x12.xy), dot(x12.zw,x12.zw)), 0.0);
  m = m*m ;
  m = m*m ;

// Gradients: 41 points uniformly over a line, mapped onto a diamond.
// The ring size 17*17 = 289 is close to a multiple of 41 (41*7 = 287)

  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;

// Normalise gradients implicitly by scaling m
// Approximation of: m *= inversesqrt( a0*a0 + h*h );
  m *= 1.79284291400159 - 0.85373472095314 * ( a0*a0 + h*h );

// Compute final noise value at P
  vec3 g;
  g.x  = a0.x  * x0.x  + h.x  * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}  /*-*/
float snoise(vec3 v)
{
  const vec2  C = vec2(1.0/6.0, 1.0/3.0) ;
  const vec4  D = vec4(0.0, 0.5, 1.0, 2.0);

// First corner
  vec3 i  = floor(v + dot(v, C.yyy) );
  vec3 x0 =   v - i + dot(i, C.xxx) ;

// Other corners
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min( g.xyz, l.zxy );
  vec3 i2 = max( g.xyz, l.zxy );

  //   x0 = x0 - 0.0 + 0.0 * C.xxx;
  //   x1 = x0 - i1  + 1.0 * C.xxx;
  //   x2 = x0 - i2  + 2.0 * C.xxx;
  //   x3 = x0 - 1.0 + 3.0 * C.xxx;
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy; // 2.0*C.x = 1/3 = C.y
  vec3 x3 = x0 - D.yyy;      // -1.0+3.0*C.x = -0.5 = -D.y

// Permutations
  i = mod289(i); 
  vec4 p = permute( permute( permute( 
             i.z + vec4(0.0, i1.z, i2.z, 1.0 ))
           + i.y + vec4(0.0, i1.y, i2.y, 1.0 )) 
           + i.x + vec4(0.0, i1.x, i2.x, 1.0 ));

// Gradients: 7x7 points over a square, mapped onto an octahedron.
// The ring size 17*17 = 289 is close to a multiple of 49 (49*6 = 294)
  float n_ = 0.142857142857; // 1.0/7.0
  vec3  ns = n_ * D.wyz - D.xzx;

  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);  //  mod(p,7*7)

  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_ );    // mod(j,N)

  vec4 x = x_ *ns.x + ns.yyyy;
  vec4 y = y_ *ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);

  vec4 b0 = vec4( x.xy, y.xy );
  vec4 b1 = vec4( x.zw, y.zw );

  //vec4 s0 = vec4(lessThan(b0,0.0))*2.0 - 1.0;
  //vec4 s1 = vec4(lessThan(b1,0.0))*2.0 - 1.0;
  vec4 s0 = floor(b0)*2.0 + 1.0;
  vec4 s1 = floor(b1)*2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));

  vec4 a0 = b0.xzyw + s0.xzyw*sh.xxyy ;
  vec4 a1 = b1.xzyw + s1.xzyw*sh.zzww ;

  vec3 p0 = vec3(a0.xy,h.x);
  vec3 p1 = vec3(a0.zw,h.y);
  vec3 p2 = vec3(a1.xy,h.z);
  vec3 p3 = vec3(a1.zw,h.w);

//Normalise gradients
  vec4 norm = taylorInvSqrt(vec4(dot(p0,p0), dot(p1,p1), dot(p2, p2), dot(p3,p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;

// Mix final noise value
  vec4 m = max(0.5 - vec4(dot(x0,x0), dot(x1,x1), dot(x2,x2), dot(x3,x3)), 0.0);
  vec4 m2 = m * m;
  vec4 m4 = m2 * m2;
  vec4 pdotx = vec4(dot(p0,x0), dot(p1,x1), dot(p2,x2), dot(p3,x3));

// // Determine noise gradient
//   vec4 temp = m2 * m * pdotx;
//   gradient = -8.0 * (temp.x * x0 + temp.y * x1 + temp.z * x2 + temp.w * x3);
//   gradient += m4.x * p0 + m4.y * p1 + m4.z * p2 + m4.w * p3;
//   gradient *= 105.0;

  return 105.0 * dot(m4, pdotx);
}  /*-*/
float fbm(vec2 p){
  float n = 0.0;
  float a = 0.5;
  float f = 1.0;
  for (int i = 0; i < 5; i++)
  {
      n += a * snoise(p * f);
      f *= 2.0;
      a *= 0.5;
  }
  return n;
}  /*-*/
float fbm(vec3 p){
  float n = 0.0;
  float a = 0.5;
  float f = 1.0;
  for (int i = 0; i < 5; i++)
  {
      n += a * snoise(p * f);
      f *= 2.0;
      a *= 0.5;
  }
  return n;
}  /*-*/
///


//// SDF Rendering
vec2 equirect_uv(vec3 dir){
  float u = atan(dir.z, dir.x) / TAU + 0.5;
  float v = .5 - asin(clamp(dir.y, -1., 1.)) / PI;
  return vec2(u, 1. - v);
}/*-*/
float simpleShadow( in vec3 ro, in vec3 rd )
{
  float t = SURF_DIST * 4.;
  const float MAX_DIST = 48.;
  for(int i = 0; i < 29; i++)
  {
    float d = map(ro + rd * t).distance;
    if (d < SURF_DIST) return 0.;
    t += d;
    if (t > MAX_DIST) break;
  }/*-*/
  return 1.;
}/*-*/
// https://www.shadertoy.com/view/Xds3zN
vec3 get_normal(vec3 p)
{
    vec3 n = vec3(0.0);
    for( int i=0; i<4; i++ )
    {
        vec3 e = 0.5773*(2.0*vec3((((i+3)>>1)&1),((i>>1)&1),(i&1))-1.0);
        n += e*map(p+0.0005*e).distance;
      // if( n.x+n.y+n.z>100.0 ) break;
    }/*-*/
    return normalize(n);
}
vec4 render_sky(
  in vec3 ro,
  in vec3 rd,
  in vec3 sunDirection,
  in float smoothness
);
// https://iquilezles.org/articles/nvscene2008/rwwtt.pdf
float calcAO( in vec3 pos, in vec3 nor )
{
	float occ = 0.0;
    float sca = 1.0;
    for( int i=0; i<5; i++ )
    {
        float h = 0.01 + 0.125*float(i)/4.2;
        float d = map( pos + h*nor ).distance;
        occ += (h-d)*sca;
        sca *= 1.0;
        if( occ>0.409 ) break;
    }
    return clamp( 1.0 - 2.364*occ, 0.0, 1.0 ) * (0.5+0.5*nor.y);
}  /*-*/
vec3 apply_lighting(vec3 col, vec3 p, vec3 n, vec3 rd, vec3 sunDirection, float reflectivity, float smoothness)
{

  vec3 reflrd = reflect(rd, n);
  vec4 reflSky = render_sky(p, reflrd, sunDirection, smoothness);

  float diffuse = max(dot(n, sunDirection), 0.0);
  float ambient = 0.5 + 0.5 * max(dot(
      n, normalize(vec3(-1.0, 1.0, -0.058))
  ), 0.0);

  float shadow = simpleShadow(p + sunDirection * 0.1, sunDirection);
  float ao = calcAO(p, n);

  vec3 halfDir = normalize(sunDirection - rd);
  // highlight
  float specular = pow(max(dot(n, halfDir), 0.0), 219.52);
  specular *= 0.348;

  vec3 sunColor     = vec3(0.794, 0.735, 0.416);
  vec3 ambientColor = vec3(0.20, 0.24, 0.30);
  vec3 specColor    = vec3(0.925, 0.986, 0.802);

  col *= ambientColor * ambient + sunColor * diffuse * shadow;
  col *= mix(1., ao, 0.33);
  col += specColor * specular * shadow;
  col += reflSky.rgb * reflectivity;

  return col;
}

struct RaymarchResult
{
  bool hit;
  vec3 p;
  SDF sdf;
  float steps;
  float max_steps;
};
////

/////// 
///
///  Camera functions
///
mat2 rotate2d(float turns)
{
  float angle = turns * TAU;
  float c = cos(angle);
  float s = sin(angle);

  return mat2(c, s, -s, c);
}/*-*/
vec3 rotate(vec3 p, vec3 r)
{
    p.xy = rotate2d(r.z) * p.xy;
    p.zx = rotate2d(r.y) * p.zx;
    p.yz = rotate2d(r.x) * p.yz;
    return p;
}/*-*/
vec3 translate(vec3 p, vec3 position) { return p - position; }
vec3 translate_and_rotate(vec3 p, vec3 position, vec3 rotation) { return rotate(translate(p, position), rotation); }

void camera_rays(
  vec3 eyePosition,
  float fov,
  vec3 rotation,
  out vec3 ro, out vec3 rd
  )
{
  vec2 p = gl_FragCoord.xy / u_resolution * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;
  float zoom = 1.0 / tan(radians(fov) * 0.5);
  ro = eyePosition;
  rd = normalize(vec3(p, -zoom));
  rd.xy = rotate2d(rotation.z * .5) * rd.xy;
  rd.yz = rotate2d(rotation.y * .5) * rd.yz;
  rd.xz = rotate2d(rotation.x * .5) * rd.xz;
}
void camera_rays_lookat(
  vec3 eyePosition,
  float fov,
  vec3 lookAt,
  float roll,
  out vec3 ro, out vec3 rd
  )
{
  vec2 p = gl_FragCoord.xy / u_resolution * 2.0 - 1.0;
  p.x *= u_resolution.x / u_resolution.y;
  float zoom = 1.0 / tan(radians(fov) * 0.5);
  vec3 fwd = normalize(lookAt - eyePosition);
  vec3 right = normalize(cross(fwd, abs(fwd.y) > 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  p = rotate2d(roll * .5) * p;
  ro = eyePosition;
  rd = normalize(fwd * zoom + right * p.x + up * p.y);
}
void camera_rays_orbit(
    vec3 target,
    float radius,
    float yaw,
    float pitch,
    float roll,
    float fov,
    out vec3 ro,
    out vec3 rd
)
{
    float azimuth = yaw * TAU;
    float elevation = clamp(pitch, -0.24, 0.24) * TAU;
    float horizontal = cos(elevation);

    vec3 offset = radius * vec3(
        sin(azimuth) * horizontal,
        sin(elevation),
        cos(azimuth) * horizontal
    );

    camera_rays_lookat(target + offset, fov, target, roll, ro, rd);
}/*-*/

vec3 get_3d_position(in vec3 ro, in vec3 rd, in float travel)
{
  return ro + rd * travel;
}
/////

/////
//
//  Ray casting functions:
//      See: https://iquilezles.org/articles/intersectors/
// 
bool hit_plane(
  in vec3 ro,
  in vec3 rd,
  float height,
  out float travel,
  out vec3 p
) {
  travel = (height - ro.y) / rd.y;
  p = get_3d_position(ro, rd, travel);
  return travel > 0.0;
}
//
////

vec3 apply_fog(in vec3 col, in float travel)
{
  if (travel < 0.0) return col;
  vec3 colHorizon = vec3(0.807, 0.846, 0.942);
  float fogDensity = 0.021;
  return mix(col, colHorizon, 1.0 - exp(-travel * fogDensity));  
}
vec3 get_cloud_layer_color(in vec3 col, in vec3 worldPosition, in vec3 viewDirection)
{
  vec2 tuv = worldPosition.xz * 0.071;
  vec3 texCol1 = texture(u_light_tex1, tuv).rgb;
  vec3 texCol2 = texture(u_light_tex2, tuv).rgb;
  vec3 texCol = mix(texCol1, texCol2, 0.3 * sin(0.4 * u_time) + 0.3);
  
  float a = texCol.r;
  a = 1.0 - smoothstep(0.336, 0.0, a);
  // a = smoothstep(0.309, 1.5408, a);
  // a = a * a * a; // Maybe the clouds are sharper?
  
  vec3 cloudCol = vec3(1.0);
  
  // return col += texCol.rgb * a; // Maybe the clouds are additive?
  return mix(col, texCol.rgb, a );
}
vec4 render_sky(
  in vec3 ro,
  in vec3 rd,
  in vec3 sunDirection,
  float smoothness
) {
  vec3 col1 = skyCol1;
  vec3 col2 = skyCol2;
  vec3 horizonColor = skyHorizonCol;

  vec3 col = col1;
  col = mix(col, col2, smoothstep(0.039, 1.0, sin(0.2 * u_time) * rd.x));
  // col = mix(horizonColor, col, smoothstep(0., 0.2, rd.y));
  col = mix(col, horizonColor, smoothstep(0.271, 0.0, rd.y));

  // float alignment = clamp(dot(rd, sunDirection), -1.0, 1.0);
  // float sunGlow = pow(max(alignment, 0.0), 10.588758);
  // vec3 sunColor = vec3(0.83, 0.667, 0.177);

  // col += sunColor * (sunGlow * 0.582);
  
  float travel;
  vec3 p;
  float alpha = 0.0;

  // Northern Light
  float cloudTop = 4.337559;
  float cloudBottom = 0.87552;
  float cloud_num = 126.6;
  vec3 cloud_col = vec3(0.);


  for (float i = 0.; i < cloud_num; i += 1.){
    if (hit_plane(ro, rd, mix(cloudTop, cloudBottom, i / cloud_num), travel, p))
    {
      cloud_col += 0.036 * (i / cloud_num) * get_cloud_layer_color(col, p - vec3(10. + 0.2 * u_time, 0.0, 0.0), rd);
      cloud_col = min(vec3(1.0), cloud_col);
      // cloud_col = apply_fog(cloud_col, p, rd, travel);
    }
  }

  col += cloud_col;

  return vec4(col, alpha);
}

RaymarchResult raymarch(vec3 ro, vec3 rd)
{
    SDF sdf = SDF(-1, 0.);
    float t = 0.0;
    vec3 p = ro;
    const int MAX_STEPS = 166;
    const float MAX_DIST = 160.;
    bool hit = false;
    int steps = 0;
    for (int i = 0; i < MAX_STEPS; i++)
    {
      steps++;
      p = ro + rd * t;

      SDF m = map(p);

      float d = m.distance;

      if (d < SURF_DIST) {
          sdf = m;
          hit = true;
          break;
      }

      t += d;

      if (t > MAX_DIST)
          break;
    }
    return RaymarchResult(
        hit, p, sdf, float(steps), float(MAX_STEPS)
    );
}

float floor_height(vec3 p)
{
  float floorY = 0.0;
  floorY += fbm(p.xz * 0.057) * 0.536 * min(5.8, p.z);
  // floorY += fbm(p.xz * 0.195) * 0.328;
  floorY += fbm(p.xz * 0.876) * 0.224 * min(0.58, 0.06 * p.z);
  floorY *= 1.0;
  return floorY;
}

SDF map_trees(vec3 p)
{
    vec2 cell;
    float spacing = 0.255;
    
    // We can modify space, limited to one "object"
    float radius = 0.04;
    // radius += abs(sin(cell.x + cell.y) * 0.063);
    // // float rnoise = textureLod(u_tex_sphereSize, cell.xy * 0.09, 2.805).r + -0.504;
    // float rnoise = cnoise(cell.xy * 0.317) - -0.428;
    // rnoise += cnoise(cell.xy * 0.51) * 0.294;
    // radius *= smoothstep(
    //   0.563, 0.848, 
    //   rnoise
    //   );
    // radius += cnoise(cell.xy * 4.2372) * radius * 0.44;
    float h = -floor_height(
        0.41 + vec3(cell.x, 0., cell.y)
    );
    vec3 sphereCenter = vec3(
        cell.x,
        h + radius + SURF_DIST * 14.04,
        cell.y
    );
    return SDF(ID_TREES, sdSphere(p - sphereCenter, radius));
}
// Returns distance, outputs objectID (0=plane, 1=sphere)
SDF map(vec3 p)
{
  // "SDF" is our made up container
  // that stores 
  //   a float distance as "d"
  //   an int objectID as "id"
//
  
  // We add our objects here
  // by creating an "SDF( distance, id )" 
  //  e.g. SDF( sdBox(...), 3 )

  //
  SDF result = SDF(-1, 1e20);

  vec3 floorP = p;
  float floorY = floor_height(p);
  floorP.y += floorY;
  
  vec3 waterP = p - vec3(0.0, -0.488, 0.0);  
  float waterY = 0.;
  waterY += fbm((p + 0.2 * vec3(u_time)).xz * 0.106) * 0.029;
  waterY += fbm((p - 0.085 * vec3(u_time)).xz * 0.286) * 0.008;
  waterP.y += waterY;

  SDF floor = SDF(ID_GROUND, sdPlane(floorP, vec3(0.,1.,0.), 0.));
  SDF water = SDF(ID_WATER, sdPlane(waterP, vec3(0.,1.,0.), 0.0));

  SDF trees = map_trees(p);

  result = opUnion(result, floor);
  // result = opUnion(result, trees);
  result = opUnion(result, water);

  return result;
}



vec4 render_scene(vec3 ro, vec3 rd)
{
  vec3 sunDirection = normalize(vec3(0.356, 0.158, 0.29));

  vec3 col = render_sky(ro, rd, sunDirection, 0.).rgb;

  RaymarchResult rr = raymarch(ro, rd);

  // col = vec3(smoothstep(0.009, 0.876, rr.steps / rr.max_steps));
  
  // return vec4(col, 1.0);

  if (!rr.hit)
    return vec4(col, 1.);

  vec3 p = rr.p;
  vec3 n = get_normal(p);

  float reflectivity = 0.;
  float smoothness = 0.;

  if (rr.sdf.id == ID_GROUND)
  {
    col = vec3(0.322);
    col = mix(
        vec3(0.5),
        vec3(0.0),
        smoothstep(0.073, -0.328, p.y)
    );
    col = mix(
        col,
        vec3(1.0),
        smoothstep(0.004, 0.477, p.y)
    );
    reflectivity = 0.;
    col = mix(col, vec3(0.266, 0.983, 0.655), pow(rr.steps * 5.552 / rr.max_steps, 0.851));    

    col = apply_lighting(col, p, n, rd, sunDirection, reflectivity, smoothness);

    col = apply_fog(col, length(ro - p));
  }
  if (rr.sdf.id == ID_WATER) {

    col = vec3(0.0, 0.342, 0.55);
    reflectivity = 0.285;
    smoothness = 0.166;

    vec3 reflRd = reflect(rd, n);

    RaymarchResult reflRr = raymarch(p + reflRd * 0.03, reflRd);


    vec3 groundCol = vec3(1., 0.,0.);
    if (reflRr.hit){

      if (reflRr.sdf.id == ID_GROUND){
        groundCol = mix(
            vec3(0.5),
            vec3(0.0),
            smoothstep(0.073, -0.328, p.y)
        );
        groundCol = mix(
            groundCol,
            vec3(1.0),
            smoothstep(0.004, 0.477, p.y)
        );
        reflectivity = 0.085;
        groundCol = mix(col, vec3(0.266, 0.983, 0.655), pow(rr.steps * 5.552 / rr.max_steps, 0.376));

        groundCol = apply_lighting(groundCol, reflRr.p, get_normal(reflRr.p), reflRd, sunDirection, reflectivity, smoothness);
        col = apply_fog(col, length(ro - p));

      }
      // col = groundCol;
    }
    else {
      groundCol = render_sky(p, reflRd, sunDirection, 0.).rgb;
      
    }
    col = mix(col, groundCol, 0.543);
    // col = mix(col, groundCol, 0.543 + 0.119 * reflRr.p.y);
    col = mix(vec3(0.9, 0.9, 0.9), col, min(1.0, 0.939 + 0.168 * reflRr.p.y));
    
  }



  // col = vec3(rr.steps);
  // col = vec3(pow(rr.steps, 0.909));

  return vec4(col, 1.);
}

uniform float u_cameraType; // 0.0 [0., 2]

void main() {
    vec2 uv = gl_FragCoord.xy / u_resolution;
    vec2 uv_aspect_corrected = (gl_FragCoord.xy - 0.5 * u_resolution) / min(u_resolution.x, u_resolution.y);

    vec3 col = vec3(0.);

    // Let's set up the variables we'll use later
    vec3 ro, rd;

    vec3 eyePosition = vec3(0.0, 0.0, 0.0);
    float fov = fieldOfView;

    vec3 target = vec3(0., 1., 1.);
    float t = 0.;

    switch(int(floor(u_cameraType))) {
      case 0:
        camera_rays(
            eyePosition + vec3(sin(t) * .2, cos(t) * .2, 0.), fov,
            vec3(1.0, 0.03, 0.0),
            ro, rd // This function assigns ro and rd
        );
        break;
      case 1:
      target = vec3(0.0, 0.71, 1.0);
      camera_rays_lookat(
        eyePosition + vec3(sin(t) * .2, cos(t) * .2, 0.),
        fov,
        target, 0.0,
        ro, rd
        );
        break;
      case 2:
      vec3 target = vec3(0.0, 0.036, 1.0);
      camera_rays_lookat(
        eyePosition + vec3(sin(t) * .2, cos(t) * .2, 0.),
        fov,
        target, 0.0,
        ro, rd
        );
        break;
    }

    col = render_scene(ro, rd).rgb;
    col = tanh(col / 0.786);

    fragColor = vec4(col, 1.0);
}
