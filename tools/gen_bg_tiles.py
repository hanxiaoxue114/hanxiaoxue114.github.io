# Seamless irregular-tile line pattern: shared Voronoi edges, 1px opaque lines.
import sys, numpy as np
from scipy.spatial import Voronoi
out, N, color = sys.argv[1], int(sys.argv[2]), sys.argv[3]
W = H = 800
rng = np.random.default_rng(11)
pts = rng.random((N,2))*[W,H]
offs = [(dx,dy) for dx in (-W,0,W) for dy in (-H,0,H)]
def vor(p): return Voronoi(np.vstack([p+o for o in offs]))
c0 = offs.index((0,0))*N
for _ in range(2):
    v = vor(pts)
    pts = np.array([v.vertices[v.regions[v.point_region[c0+i]]].mean(0) for i in range(N)]) % [W,H]
v = vor(pts)
segs=set()
for (a,b),(i,j) in zip(v.ridge_points, v.ridge_vertices):
    if i<0 or j<0: continue
    if c0<=a<c0+N or c0<=b<c0+N:
        p,q = v.vertices[i], v.vertices[j]
        for dx,dy in offs:
            P,Q = p+[dx,dy], q+[dx,dy]
            if max(P[0],Q[0])<0 or min(P[0],Q[0])>W or max(P[1],Q[1])<0 or min(P[1],Q[1])>H: continue
            segs.add((round(P[0],1),round(P[1],1),round(Q[0],1),round(Q[1],1)))
d=' '.join(f'M{a},{b}L{c},{e}' for a,b,c,e in segs)
open(out,'w').write(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><path d="{d}" fill="none" stroke="{color}" stroke-width="1" stroke-linecap="round"/></svg>')
print(len(segs),'segments')
