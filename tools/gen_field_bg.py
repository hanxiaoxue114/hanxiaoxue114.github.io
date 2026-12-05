# Seamless hand-drawn "field / garden" background: continuous wavy furrow lines.
# With "bare" (what the site uses) nothing grows on them: visitors plant things on /plant/.
# Without it, sprouts, grass, flowers and mushrooms are scattered along the lines.
import sys, math, random
out=sys.argv[1]; color=sys.argv[2] if len(sys.argv)>2 else '#c8c8c8'; seed=int(sys.argv[3]) if len(sys.argv)>3 else 4
bare='bare' in sys.argv[4:]   # bare: furrow lines only; everything growing comes from visitors (/plant/)
random.seed(seed); W,H=1000,800
P=lambda x,y:f"{x:.1f},{y:.1f}"
# layers: furrows stay in the base line colour; plants/flowers get soft garden colours
d=[]; grass=[]; sprouts=[]; flowers=[]; pebbles=[]
crand=random.Random(seed+100)   # separate RNG for colours so the layout stays identical
PETALS=[('#e9a6b8','#f9e1e7'),('#f1c45e','#fbefcb'),('#b8c4ea','#e9edf8'),('#f0a37a','#fbe3d6')]
def furrow_y(base,x,ph,a1,a2):
    # periodic in x with period W -> seamless horizontally
    return base+a1*math.sin(2*math.pi*x/W*1+ph)+a2*math.sin(2*math.pi*x/W*3+ph*1.7)
rows=[]; y=random.uniform(20,60)
while y<H-20:
    rows.append(y); y+=random.uniform(55,105)
deco_spots=[]; furrows=[]
for base in rows:
    ph=random.uniform(0,6.3); a1=random.uniform(8,22); a2=random.uniform(2,6)
    furrows.append((base,ph,a1,a2))
    # one continuous wavy furrow across the whole tile (periodic in x, so it joins seamlessly)
    xs=[-20+ (W+40)*i/120 for i in range(121)]
    pts=[(xx, furrow_y(base,xx,ph,a1,a2)+random.uniform(-0.9,0.9)) for xx in xs]
    s_=f"M{P(*pts[0])}"
    for i in range(1,len(pts)-1,2): s_+=f" Q{P(*pts[i])} {P(*pts[i+1])}"
    d.append(s_)
    # occasional loose second pass over a short stretch, like a pen going back over the line
    for k in range(0,len(pts)-6,12):
        if random.random()<0.18:
            q=[(px+random.uniform(-1,1),py+2.5) for px,py in pts[k:k+5]]
            d.append(f"M{P(*q[0])} Q{P(*q[len(q)//2])} {P(*q[-1])}")
    # spots for plants along the furrow
    for xx,yy in pts[2:-2:3]:
        if 0<=xx<W and random.random()<0.22 and not bare: deco_spots.append((xx,yy))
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
def fern(x,y,s):
    # arching stalk with alternating leaflets (dark green)
    lean=random.choice((-1,1))*random.uniform(0.25,0.6)
    pts=[(x+lean*s*t*t, y-s*t) for t in (0,0.25,0.5,0.75,1.0)]
    r=f" M{P(*pts[0])} Q{P(*pts[1])} {P(*pts[2])} Q{P(*pts[3])} {P(*pts[4])}"
    for i,t in enumerate((0.3,0.48,0.66,0.84)):
        px,py=x+lean*s*t*t,y-s*t; L=s*(0.42-0.07*i)
        for side in (-1,1):
            r+=f" M{P(px,py)} Q{P(px+side*L*0.5,py-L*0.35)} {P(px+side*L,py-L*0.1)}"
    return r
def clover(x,y,s):
    # short stem + three round leaves
    r=f" M{P(x,y)} Q{P(x+1,y-s*0.5)} {P(x,y-s*0.9)}"
    cx,cy=x,y-s*0.9-s*0.3
    for k in range(3):
        a=-math.pi/2+2*math.pi*k/3+random.uniform(-.2,.2); R=s*0.42
        lx,ly=cx+R*math.cos(a),cy+R*math.sin(a)
        r+=f" M{P(cx,cy)} Q{P(lx+R*0.9*math.cos(a-1.1),ly+R*0.9*math.sin(a-1.1))} {P(lx+R*0.5*math.cos(a),ly+R*0.5*math.sin(a))} Q{P(lx+R*0.9*math.cos(a+1.1),ly+R*0.9*math.sin(a+1.1))} {P(cx,cy)}"
    return r
def wheat(x,y,s):
    # tall blade with a seed head of short ticks (olive)
    lean=random.uniform(-0.3,0.3)
    tx,ty=x+lean*s,y-s
    r=f" M{P(x,y)} Q{P(x+lean*s*0.3,y-s*0.55)} {P(tx,ty)}"
    for i in range(5):
        t=0.55+i*0.11; px,py=x+lean*s*t,y-s*t
        for side in (-1,1):
            r+=f" M{P(px,py)} l{side*2.2:.1f},{-1.6:.1f}"
    return r
def mushroom(x,y,s):
    # little toadstool: stem + domed cap (tan)
    w=s*0.9
    stem=f" M{P(x-s*0.18,y)} Q{P(x-s*0.2,y-s*0.5)} {P(x-s*0.15,y-s*0.75)} M{P(x+s*0.18,y)} Q{P(x+s*0.2,y-s*0.5)} {P(x+s*0.15,y-s*0.75)}"
    cap=f" M{P(x-w,y-s*0.72)} Q{P(x,y-s*1.75)} {P(x+w,y-s*0.72)} Q{P(x,y-s*0.55)} {P(x-w,y-s*0.72)} Z"
    return stem,cap
def flower(x,y,s):
    stem=f" M{P(x,y)} Q{P(x+2,y-s)} {P(x,y-s*1.8)}"
    cx,cy=x,y-s*1.8-s*0.6
    petals=""
    for k in range(5):
        a=2*math.pi*k/5+random.uniform(-.25,.25)
        petals+=f" M{P(cx+s*0.2*math.cos(a),cy+s*0.2*math.sin(a))} Q{P(cx+s*0.9*math.cos(a+0.45),cy+s*0.9*math.sin(a+0.45))} {P(cx+s*0.75*math.cos(a-0.1),cy+s*0.75*math.sin(a-0.1))} Z"
    stroke,fill=crand.choice(PETALS)
    return stem, petals, (cx,cy,s*0.22), stroke, fill
# thin out: keep plants at least 48px apart within a row band, so no spot gets crowded
spots=[]
for x,y in deco_spots:
    if all(abs(x-px)>48 or abs(y-py)>30 for px,py in spots): spots.append((x,y))
ferns=[]; clovers=[]; wheats=[]; mushrooms=[]
for x,y in spots:
    r=random.random()
    if   r<0.20: grass.append(tuft(x,y,random.uniform(9,15)))
    elif r<0.40: sprouts.append(sprout(x,y,random.uniform(10,15)))
    elif r<0.54: ferns.append(fern(x,y,random.uniform(14,20)))
    elif r<0.67: clovers.append(clover(x,y,random.uniform(7,10)))
    elif r<0.78: wheats.append(wheat(x,y,random.uniform(14,20)))
    elif r<0.85: mushrooms.append(mushroom(x,y,random.uniform(5,7)))
    else:        flowers.append(flower(x,y,random.uniform(5,7)))
GRASS='#bcd3b4'; MID='#8fb886'; LEAF='#e3efdf'; DARK='#5f8f5a'; OLIVE='#aeb27a'; PEBBLE='#d6d2c8'; PEBBLE_FILL='#f1efe9'
tile =f'<path stroke="{color}" d="{" ".join(d)}"/>'
tile+=f'<path stroke="{GRASS}" d="{" ".join(grass)}"/>'
tile+=f'<path stroke="{MID}" fill="{LEAF}" d="{" ".join(sprouts)}"/>'
tile+=f'<path stroke="{DARK}" d="{" ".join(ferns)}"/>'
tile+=f'<path stroke="{MID}" fill="#d4e6cf" d="{" ".join(clovers)}"/>'
tile+=f'<path stroke="{OLIVE}" d="{" ".join(wheats)}"/>'
tile+=f'<path stroke="#b89a7a" d="{" ".join(m[0] for m in mushrooms)}"/>'
tile+=f'<path stroke="#c98a7a" fill="#f3dcd2" d="{" ".join(m[1] for m in mushrooms)}"/>'
tile+=f'<path stroke="{MID}" d="{" ".join(f[0] for f in flowers)}"/>'
for stem,petals,(cx,cy,cr),stroke,fill in flowers:
    tile+=f'<path stroke="{stroke}" fill="{fill}" d="{petals}"/><circle cx="{cx:.1f}" cy="{cy:.1f}" r="{cr:.1f}" fill="#f3cf62" stroke="#d9ac3c"/>'
svg=(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">'
     f'<defs><g id="t" fill="none" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">{tile}</g></defs>'
     + "".join(f'<use href="#t" x="{dx}" y="{dy}"/>' for dx,dy in ((-W,0),(0,0),(W,0),(0,-H),(0,H)))
     + '</svg>')
open(out,'w').write(svg); print(len(svg)//1024,'KB')
# furrow geometry for assets/js/garden.js, so planted things can sit on the same lines
import os
js=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','assets','js','garden-furrows.js')
rows_js=",".join(f"[{b:.1f},{ph:.3f},{a1:.1f},{a2:.1f}]" for b,ph,a1,a2 in furrows)
open(js,'w').write(f"/* generated by tools/gen_field_bg.py: tile {W}x{H}; rows = [base, phase, a1, a2];\n   y(x) = base + a1*sin(2*pi*x/W + phase) + a2*sin(2*pi*x/W*3 + phase*1.7) */\nwindow.GARDEN_FURROWS = {{ w: {W}, h: {H}, rows: [{rows_js}] }};\n")
print('furrows ->', os.path.relpath(js))
