# Seamless hand-drawn "field / garden" background: loose wavy furrow lines
# broken into strokes, sprouts & grass sitting on them, a few pebbles.
import sys, math, random
out=sys.argv[1]; color=sys.argv[2] if len(sys.argv)>2 else '#c8c8c8'; seed=int(sys.argv[3]) if len(sys.argv)>3 else 4
random.seed(seed); W,H=1000,800
P=lambda x,y:f"{x:.1f},{y:.1f}"
d=[]
def furrow_y(base,x,ph,a1,a2):
    # periodic in x with period W -> seamless horizontally
    return base+a1*math.sin(2*math.pi*x/W*1+ph)+a2*math.sin(2*math.pi*x/W*3+ph*1.7)
rows=[]; y=random.uniform(20,60)
while y<H-20:
    rows.append(y); y+=random.uniform(55,105)
deco_spots=[]
for base in rows:
    ph=random.uniform(0,6.3); a1=random.uniform(8,22); a2=random.uniform(2,6)
    x=random.uniform(-40,0)
    while x<W:
        L=random.uniform(60,220); gap=random.uniform(12,60)
        xs=[x+L*i/12 for i in range(13)]
        pts=[(xx, furrow_y(base,xx,ph,a1,a2)+random.uniform(-1.2,1.2)) for xx in xs]
        s=f"M{P(*pts[0])}"
        for i in range(1,len(pts)-1,2): s+=f" Q{P(*pts[i])} {P(*pts[i+1])}"
        d.append(s)
        if random.random()<0.25:  # loose second pass on part of the stroke
            k=random.randint(0,6); q=[(px+random.uniform(-1,1),py+2.5) for px,py in pts[k:k+5]]
            if len(q)>=3: d.append(f"M{P(*q[0])} Q{P(*q[len(q)//2])} {P(*q[-1])}")
        # spots for plants on this stroke
        for xx,yy in pts[2:-2:3]:
            if random.random()<0.22: deco_spots.append((xx,yy))
        x+=L+gap
def tuft(x,y,s):
    r=""
    for a in (-0.5,-0.12,0.28):
        a+=random.uniform(-0.15,0.15); L=s*random.uniform(0.6,1.1)
        r+=f" M{P(x,y)} Q{P(x+L*0.15*math.sin(a),y-L*0.6)} {P(x+L*math.sin(a),y-L*math.cos(a))}"
    return r
def sprout(x,y,s):
    tx,ty=x+random.uniform(-2,2),y-s
    r=f" M{P(x,y)} Q{P(x-2,y-s*0.5)} {P(tx,ty)}"
    for side in (-1,1):
        sc=random.uniform(0.8,1.15)
        lx,ly=tx+side*s*0.6*sc,ty-s*0.3*sc
        r+=f" M{P(tx,ty)} Q{P(tx+side*s*0.2,ty-s*0.5*sc)} {P(lx,ly)} Q{P(tx+side*s*0.35,ty+s*0.05)} {P(tx,ty)}"
    return r
def flower(x,y,s):
    r=f" M{P(x,y)} Q{P(x+2,y-s)} {P(x,y-s*1.8)}"
    cx,cy=x,y-s*1.8-s*0.6
    for k in range(5):
        a=2*math.pi*k/5+random.uniform(-.25,.25)
        r+=f" M{P(cx+s*0.2*math.cos(a),cy+s*0.2*math.sin(a))} Q{P(cx+s*0.9*math.cos(a+0.45),cy+s*0.9*math.sin(a+0.45))} {P(cx+s*0.75*math.cos(a-0.1),cy+s*0.75*math.sin(a-0.1))}"
    return r
for x,y in deco_spots:
    r=random.random()
    if r<0.45: d.append(tuft(x,y,random.uniform(9,15)))
    elif r<0.82: d.append(sprout(x,y,random.uniform(10,15)))
    else: d.append(flower(x,y,random.uniform(5,7)))
# scattered pebbles & seed dots between rows
for _ in range(14):
    x,y=random.uniform(0,W),random.uniform(0,H); r=random.uniform(3,6)
    q=[(x+r*math.cos(t)*random.uniform(.8,1.2)*1.4,y+r*math.sin(t)*random.uniform(.8,1.2)) for t in [i*math.pi/3 for i in range(6)]]
    d.append(f"M{P(*q[0])} Q{P(*q[1])} {P(*q[2])} Q{P(*q[3])} {P(*q[4])} Q{P(*q[5])} {P(*q[0])}")
for _ in range(45):
    x,y=random.uniform(0,W),random.uniform(0,H); d.append(f"M{P(x,y)} l0.1,0.1")
body=" ".join(d)
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
     f'<g fill="none" stroke="{color}" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">'
     + "".join(f'<path transform="translate({dx},{dy})" d="{body}"/>' for dx,dy in ((-W,0),(0,0),(W,0),(0,-H),(0,H)))
     + '</g></svg>')
open(out,'w').write(svg); print(len(svg)//1024,'KB')
