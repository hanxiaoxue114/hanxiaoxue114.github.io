# Hand-drawn style vine frame around an oval portrait (SVG line art).
import math, random, sys
random.seed(int(sys.argv[2]) if len(sys.argv)>2 else 3)
W,H=200,252; cx,cy=100,126
def smooth(pts, closed=False):
    # Catmull-Rom -> cubic Bezier
    p=pts
    d=f"M{p[0][0]:.1f},{p[0][1]:.1f}"
    n=len(p)
    for i in range(n-1):
        p0=p[i-1] if i>0 else p[i]; p1=p[i]; p2=p[i+1]; p3=p[i+2] if i+2<n else p[i+1]
        c1=(p1[0]+(p2[0]-p0[0])/6, p1[1]+(p2[1]-p0[1])/6)
        c2=(p2[0]-(p3[0]-p1[0])/6, p2[1]-(p3[1]-p1[1])/6)
        d+=f" C{c1[0]:.1f},{c1[1]:.1f} {c2[0]:.1f},{c2[1]:.1f} {p2[0]:.1f},{p2[1]:.1f}"
    return d
def oval(t,rx,ry): return (cx+rx*math.cos(t), cy+ry*math.sin(t))
paths=[]
# sketchy oval: two loose passes that overshoot
for k,(rx,ry,ph) in enumerate([(84,110,0.3),(85.5,111,2.1)]):
    pts=[]; a0=random.uniform(0,2*math.pi); span=2*math.pi+random.uniform(0.15,0.35)
    for i in range(60):
        t=a0+span*i/59
        w=1.2*math.sin(3*t+ph)+random.uniform(-0.5,0.5)
        pts.append(oval(t,rx+w,ry+w))
    paths.append((smooth(pts), 1.0 if k==0 else 0.7))
def vine(t0,t1,amp,freq,leaf_every):
    pts=[];N=80
    for i in range(N):
        s=i/(N-1); t=t0+(t1-t0)*s
        off=amp*math.sin(freq*t*2+1.3)+0.5*amp*math.sin(5.3*t)+random.uniform(-0.4,0.4)
        taper=1-0.15*s
        pts.append(oval(t,(86+off)*taper+0.15*86*s*0+0,(112+off)*taper+0) if False else oval(t,86+off,112+off))
    paths.append((smooth(pts),1.3))
    # leaves
    i=random.randint(2,5); side=1
    while i<N-3:
        x,y=pts[i]; x2,y2=pts[i+1]
        ang=math.atan2(y2-y,x2-x)*(1 if t1>t0 else 1)
        a=ang+side*random.uniform(0.5,1.1)
        L=random.uniform(11,20)*(1-0.35*i/N)*(0.75 if side<0 else 1); Wd=L*random.uniform(0.35,0.5)
        tip=(x+L*math.cos(a), y+L*math.sin(a))
        nx,ny=-math.sin(a),math.cos(a)
        m1=(x+0.5*L*math.cos(a)+Wd*nx, y+0.5*L*math.sin(a)+Wd*ny)
        m2=(x+0.5*L*math.cos(a)-Wd*nx*0.8, y+0.5*L*math.sin(a)-Wd*ny*0.8)
        d=(f"M{x:.1f},{y:.1f} Q{m1[0]:.1f},{m1[1]:.1f} {tip[0]:.1f},{tip[1]:.1f} "
           f"Q{m2[0]:.1f},{m2[1]:.1f} {x+random.uniform(-.6,.6):.1f},{y+random.uniform(-.6,.6):.1f} "
           f"M{x:.1f},{y:.1f} L{x+0.7*L*math.cos(a):.1f},{y+0.7*L*math.sin(a):.1f}")
        paths.append((d,1.0))
        if random.random()<0.3:  # curly tendril
            r=random.uniform(4,7); b=a+side*0.3; pts2=[]
            for j in range(18):
                u=j/17; rr=r*(1-0.75*u); th=b+side*u*4.2
                base=(x+ (1-u)*0+ u*8*math.cos(b), y+u*8*math.sin(b))
                pts2.append((base[0]+rr*math.cos(th)-r*math.cos(b), base[1]+rr*math.sin(th)-r*math.sin(b)))
            paths.append((smooth([(x,y)]+pts2),0.9))
        side=-side; i+=random.randint(leaf_every-1,leaf_every+1)
d2r=math.pi/180
vine(115*d2r, 345*d2r, 7, 2.3, 4)   # long vine: bottom-left, up the left, over the top
vine(80*d2r, 15*d2r, 6, 3.1, 4)     # short sprig on lower right
svg=[f'<svg xmlns="http://www.w3.org/2000/svg" width="{W+32}" height="{H+32}" viewBox="-16 -16 {W+32} {H+32}"><g fill="none" stroke="#222" stroke-linecap="round" stroke-linejoin="round">']
for d,w in paths: svg.append(f'<path d="{d}" stroke-width="{w}"/>')
svg.append('</g></svg>')
open(sys.argv[1],'w').write(''.join(svg))
