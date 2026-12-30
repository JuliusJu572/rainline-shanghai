// Camera-to-windscreen homography shared with the physical wiper pivots.
// The occlusion comparison is in eye-space metres, ahead of mirrors and trim.
export const windscreen=`
uniform mat4 cab,invProject;
uniform float windshield,swipe;
float rainHash(vec2 uv){
 vec3 p=fract(vec3(uv.xyx)*vec3(.1451,.2371,.1234));
 p+=dot(p,p.zxy+63.12);
 return fract((p.x+p.y)*p.z);
}
float lastSwipe(vec2 point){
 float arc=atan(point.y,point.x);
 float r=length(point);
 float theta=acos(clamp(1.-(arc-.054)/.831,-1.,1.));
 vec2 delta=mod(swipe+vec2(-theta,theta),6.2831853);
 float time=min(delta.x,delta.y)*.19455;
 float edge=smoothstep(.14,.17,r)*(1.-smoothstep(.699,.727,r))*
         smoothstep(.03,.075,arc)*(1.-smoothstep(1.68,1.743,arc));
 return mix(2.76,time,edge);
}
vec4 beadField(vec2 uv,float rate,float ttl,float t){
 vec2 p=uv*vec2(rate,rate*.921);
 vec2 cell=floor(p);
 float id=rainHash(cell);
 vec2 mid=vec2(rainHash(cell+vec2(53.,3.)),rainHash(cell.yx+vec2(27.,43.)));
 vec2 xy=fract(p)-.5-(mid-.5)*.597;
 float age=mod(t+id*19.,2.21);
 if(age>ttl||id<.49)return vec4(0.);
 float r=(.048+.173*id*id*id)*smoothstep(.0,.047,age)*(1.-smoothstep(1.75,2.185,age));
 xy.y*=.929+.09*mid.x;
 xy.y+=.051*sin(id*19.+t*3.76)*id;
 float q=length(xy)/max(r,.001);
 if(q>1.1)return vec4(0.);
 float glass=1.-smoothstep(.67,1.1,q);
 vec2 n=xy/max(.001,r);
 float tip=smoothstep(.31,.72,-n.y+.36*n.x)*(1.-smoothstep(.69,.96,q));
 return vec4(n*glass,tip,glass);
}
vec3 windshieldRain(vec2 uv,float depth,vec3 base){
 vec3 ray=(invProject*vec4(uv*2.-1.,1.,1.)).xyz;
 vec3 org=cab[3].xyz,d=mat3(cab)*ray;
 float dz=-org.z/d.z;
 if(dz<=.0||depth<dz+.014)return base;
 vec2 loc=org.xy+d.xy*dz;
 if(loc.x<-.499||loc.x>1.238||loc.y<.0||loc.y>.91)return base;
 float field=smoothstep(-.49,-.39,loc.x)*smoothstep(.0,.09,loc.y);
 float a=lastSwipe(loc-vec2(-.313,.0)),b=lastSwipe(loc-vec2(.354,.0));
 float age=min(a,b);
 float t=swipe*.19455;
 vec4 r=beadField(loc,81.,age,t);
 r+=beadField(loc+vec2(12.,-7.),153.,age,t);
 r+=beadField(loc+vec2(73.,-5.),324.,age,t)*.47;
 float wax=fract(length(loc+vec2(.313,0.))*226.);
 float deposit=(1.-smoothstep(.0,.242,age))*wax;
 vec2 off=r.xy*vec2(.013,.021);
 vec3 transmit=texture2D(frame,uv+off).rgb;
 vec3 refract=mix(transmit,vec3(.051,.063,.077),.19+.072*r.w);
 refract+=vec3(.52,.64,.78)*r.z*(.861-night*.44);
 vec3 c=mix(base,refract,min(.94,r.w)*.85);
 c=mix(c,vec3(.125,.169,.197),.049*deposit);
 return mix(base,c,field*windshield);
}`
