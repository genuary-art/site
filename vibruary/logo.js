// Vibruary 2027 logo code, Copyright by Tjisse van der Draad
//
// hello and welcome to the code. this year VIBRUARY is written in rope: every
// letter is a physical string (a chain of point masses integrated with verlet),
// nailed to the page at its ends, pulled back into the shape of the letter by
// weak springs, sagging a little under its own weight and swaying in a wind
// whose strength and phase are decided by the seed. the seed contains the date,
// so every day there's a new variant, and if you click the logo the ropes get
// untied and tie themselves into the letters again.

let seed;
gen_img=(anim)=>{
  let t0=Date.now(); // for the elapsed time log at the end

  // math defs and functions
  let {min:U,max:G,floor:Z,abs:B,sin,cos,hypot:L,PI}=Math,TAU=PI*2;

  // init PRNG: deterministic per day
  if(!seed)seed="VIBRUARY2027"+new Date().toISOString().slice(0,10);
  PRNG=(s,a=9,b,c,d,R=(x=1)=>x*(x=d^d<<11,d=c,c=b,b=a,((a^=x^x>>>8^(b>>>19))>>>0)/2**32))=>([...s+1/0].map(e=>R(d^=e.charCodeAt()*a)),R);
  R=PRNG(seed);

  // PRNG functions
  T=a=>R(a)-R(a); // triangle noise
  F=(N,f)=>[...Array(N)].map((_,i)=>f(i)); // loop function

  // init canvas (same sizing contract as last year's logo)
  let ASPECT=logo.offsetWidth/logo.offsetHeight; // aspect ratio
  let V=document.createElement`canvas`;
  let cw,ch;
  cw=V.width=ASPECT*(ch=V.height=devicePixelRatio*logo.offsetWidth/ASPECT);
  logo.replaceChildren(V);
  C=V.getContext`2d`;

  // ---- seeded style: the hues change per day, the ropes stay hemp coloured ----
  hs=(h,s,l)=>`hsl(${((h%360)+360)%360} ${s}% ${l}%)`; // colour
  hu=R(360);           // background hue
  h1=hu+150+T(60);     // rope hue
  bg=hs(hu,16+Z(22*R()),3+Z(5*R()));
  cd=hs(h1,58,64);     // the ropes are hemp coloured tubes
  cs=`rgba(0,0,0,.42)`;// shadow under the ropes
  nl=hs(hu+50,26,66);  // the nails the letters hang on

  // ---- the alphabet: letter skeletons in units, y up, cap height 15 ----
  ar=(x,y,rx,ry,a,b,n)=>F(n+1,i=>{let t=TAU*(a+(b-a)*i/n);return[x+rx*cos(t),y+ry*sin(t)]}); // sample an arc
  cn=(...a)=>[].concat(...a); // glue polylines together into one continuous string
  LS={V:[9,[cn([[0,15],[4.5,0],[9,15]])]], // V (one rope)
      I:[3,[cn([[1.5,15],[1.5,0]])]], // I (just a stick)
      U:[9,[cn([[0,15],[0,6]],ar(4.5,6,4.5,6,.5,1,12),[[9,6],[9,15]])]], // U
      B:[8,[cn([[0,0],[0,15]],ar(3.6,11.25,3.75,3.75,.5,-.5,12),[[0,7.5]]),
             cn([[0,7.5]],ar(4,3.75,4,3.75,.5,-.5,12),[[0,0]])]], // B (one rope: spine + two bowls)
      R:[9,[cn([[0,0],[0,15],[4.4,15]],ar(4.4,10.6,4.4,4.4,.25,-.25,12),[[0,6.2]]),[[3.6,6.2],[9,0]]]], // R + leg
      A:[9,[cn([[0,0],[4.5,15],[9,0]]),[[1.3,5.5],[7.7,5.5]]]], // A + crossbar
      Y:[9,[cn([[0,15],[4.5,7.2]]),cn([[9,15],[4.5,7.2],[4.5,0]])]], // Y (two ropes)
      2:[8.6,[cn([[0,11]],ar(4.3,11,4.3,4,.5,0,12),[[0,0],[8.6,0]])]], // digit 2
      0:[9,[cn(ar(4.5,7.5,4.5,7.5,.25,1.25,22))]], // digit 0
      7:[8.6,[cn([[0,15],[8.6,15],[2.4,0]])]]}; // digit 7

  // ---- layout: VIBRUARY above, 2027 (a bit smaller) below ----
  gp=5.5; // letter gap in units
  gpy=4;  // gap between the year digits
  gv=3.2; // vertical gap between word and year
  wd="VIBRUARY".split``,yr="2027".split``;
  ww=wd.reduce((a,c,i)=>a+LS[c][0]+gp,0)-gp; // word width in units
  ys=.38+.06*R(); // year scale
  yw=yr.reduce((a,c,i)=>a+LS[c][0]*ys+gpy*ys,0)-gpy*ys; // year width in units
  u=U(.86*cw/ww,.80*ch/(15+gv+15*ys)); // pixels per unit
  y0=(ch-(15+gv+15*ys)*u)/2; // top margin

  // ---- make ropes out of letters ----
  rp=[]; // all the ropes
  rop=(p,sc,fl)=>{ // p = pixel points, sc = scale (for thicknesses), fl = free last point
    let n=p.length,sl=1.03+.05*R(), // slack: strings are slightly too long, so they bulge
        w=(1.35+.35*R())*sc; // rope diameter
    return {p:p.map(([x,y],i)=>{ // a point is [x,y,oldx,oldy,home_x,home_y,pin,len,normx,normy]
        let a=anim?R(cw):x,b=anim?R(ch):y; // animated ropes start out in a tangle
        return [a,b,a,b,x,y,(i&&((i!=n-1)||fl))?0:1,0,0,0]}),
      r:F(n-1,i=>L(p[i+1][0]-p[i][0],p[i+1][1]-p[i][1])*sl), // rest lengths
      w:w,                         // rope diameter
      am:(.26+.1*R())*w,             // how far the strands swing out of the core
      pi:(1.9+R()*1.3)*w,            // twist pitch
      ph:R(TAU),                     // twist phase
      hu:h1+T(26)};                  // every rope gets its own slightly different tint
  };
  mk=(q,sc,ox,oy)=>{ // resample a letter skeleton into an evenly spaced chain of points
    let p=[],d=.42*sc;
    F(q.length-1,i=>{let a=q[i],b=q[i+1],n=G(2,Z(L(b[0]-a[0],b[1]-a[1])*sc/d));
      F(n,j=>p.push([ox+(a[0]+(b[0]-a[0])*j/n)*sc,oy-(a[1]+(b[1]-a[1])*j/n)*sc]))});
    let e=q[q.length-1];p.push([ox+e[0]*sc,oy-e[1]*sc]);
    return rop(p,sc);
  };
  x=(cw-ww*u)/2; wd.map(c=>{LS[c][1].map(q=>rp.push(mk(q,u,x,y0+15*u)));x+=(LS[c][0]+gp)*u});
  x=(cw-yw*u)/2; yr.map(c=>{LS[c][1].map(q=>rp.push(mk(q,u*ys,x,y0+(15+gv+15*ys)*u-.3*u)));x+=(LS[c][0]*ys+gpy*ys)*u});

  // ---- and a few loose thread ends dangling from the letters ----
  F(8+Z(R(6)),_=>{let r=rp[R(rp.length)|0],e=r.p[(R(2)|0)?r.p.length-1:0],n=5+(R(5)|0),l=(1.6+R()*2.2)*u/n,q=[[e[4],e[5]]];
    F(n,i=>q.push([q[i][0]+l*cos(a=PI/2+T(.85)),q[i][1]+l*sin(a)]));
    rp.push(rop(q,u*.3,1))});

  // ---- the physics ----
  t=0;                          // time
  gr=.018*u;                    // gravity (per step, in pixels)
  dm=.986;                      // damping
  ks=.11;                       // how strongly the pins pull the string into shape
  wa=(.3+R()*.7)*u*.026;        // wind amplitude
  wf=.5+R()*.8;                 // wind frequency
  stp=_=>{
    t+=.016;
    let wd=sin(t*wf*TAU)*wa; // the wind blows sideways, gently
    rp.map(r=>{
      let p=r.p,n=p.length;
      F(n,i=>{let q=p[i];
        if(q[6]){q[0]=q[4];q[1]=q[5];return} // pinned points sit exactly on their nail
        let vx=(q[0]-q[2])*dm,vy=(q[1]-q[3])*dm; // verlet velocity
        q[2]=q[0];q[3]=q[1];
        q[0]+=vx+wd*(1+.5*B(sin(q[4]*.06+r.ph))); // wind pushes the slack out more
        q[1]+=vy+gr;});
      for(let k=0;k<3;k++){ // relax: inextensibility + springy memory of the letter shape
        F(n-1,i=>{let a=p[i],b=p[i+1],dx=b[0]-a[0],dy=b[1]-a[1],d=L(dx,dy)||1e-9,f=(r.r[i]-d)/d*.5;
          if(a[6]){if(!b[6]){b[0]+=dx*f*2;b[1]+=dy*f*2}}
          else if(b[6]){a[0]-=dx*f*2;a[1]-=dy*f*2}
          else {a[0]-=dx*f;a[1]-=dy*f;b[0]+=dx*f;b[1]+=dy*f}});
        F(n,_=>{let q=p[_];if(q[6])return;q[0]+=(q[4]-q[0])*ks;q[1]+=(q[5]-q[1])*ks;});
      }
    });
  };

  // ---- drawing ----
  std=(r,lw,st,ph,dx=0,dy=0)=>{ // stroke one rope (optionally offset sideways by a phase shifted sine)
    C.beginPath();C.lineWidth=lw;C.strokeStyle=st;
    r.p.map((q,i)=>{let o=r.am*sin(TAU*q[7]/r.pi+ph);C[i?'lineTo':'moveTo'](q[0]+dx+q[8]*o,q[1]+dy+q[9]*o)});
    C.stroke();
  };
  drw=_=>{
    C.fillStyle=bg;C.fillRect(0,0,cw,ch); // clear
    C.lineCap=C.lineJoin="round";
    rp.map(r=>{ // first compute arc length and normals along each rope
      let p=r.p,s=0;
      F(p.length,i=>{let q=p[i],a=p[G(i-1,0)],b=p[U(i+1,p.length-1)],q2=p[i?i-1:0],
          dx=b[0]-a[0],dy=b[1]-a[1],m=L(dx,dy)||1;
        s+=i?L(q[0]-q2[0],q[1]-q2[1]):0;q[7]=s;q[8]=-dy/m;q[9]=dx/m;});
    });
    rp.map(r=>{ // first the shadow, then the rope tube, then the strands twisted around it
      std(r,r.w*.9,cs,0,r.w*.3,r.w*.3);       // shadow on the page
      std(r,r.w*.94,cd,0);                     // the rope itself
      std(r,r.w*.36,hs(r.hu+26,50,26),r.ph);   // two strands crossing over the tube
      std(r,r.w*.36,hs(r.hu+26,50,26),r.ph+PI);
      std(r,r.w*.13,hs(r.hu,64,84),r.ph-.35);  // and a thin highlight along one of them
    });
    C.fillStyle=nl; // the nails the letters are hung on
    rp.map(r=>r.p.map(q=>{if(q[6]){C.beginPath();C.arc(q[0],q[1],r.w*.32,0,TAU);C.fill()}}));
  };

  // start the program
  F(anim?2:240,_=>stp()); // a still logo relaxes fully at once, an animated one keeps untangling
  k=_=>{if(anim){F(2,_=>stp());drw();requestAnimationFrame(k)}};
  drw();k();

  console.log(`elaps = ${Date.now()-t0}ms / ${seed}`);
};
anim=0;
logo.onclick=e=>gen_img(anim^=1); // click to refresh
gen_img(anim); // start the program

// the end thank you for reading
