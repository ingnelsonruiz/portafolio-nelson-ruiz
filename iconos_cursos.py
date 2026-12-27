"""Portadas 3D propias, una por tema, para los cursos sin imagen del certificado."""
import random
def _m(h,f):
    r=[int(h[i:i+2],16) for i in (1,3,5)]; return '#'+''.join('%02x'%max(0,min(255,round(c+(255-c)*f if f>0 else c*(1+f)))) for c in r)
def pt(x,y,z): return f'{120+(x-y)*.87:.1f} {98+(x+y)*.5-z:.1f}'
def caja(x,y,z,w,d,h,c):
    P=lambda *q:'M'+'L'.join(pt(*i) for i in q)+'z'
    return f'<path d="{P((x,y+d,z),(x+w,y+d,z),(x+w,y+d,z+h),(x,y+d,z+h))}" fill="{_m(c,-.18)}"/><path d="{P((x+w,y,z),(x+w,y+d,z),(x+w,y+d,z+h),(x+w,y,z+h))}" fill="{_m(c,-.42)}"/><path d="{P((x,y,z+h),(x+w,y,z+h),(x+w,y+d,z+h),(x,y+d,z+h))}" fill="{_m(c,.28)}"/>'
def portada(t,i):
    r=random.Random(i); o=''
    if t=='Inventarios':
        for x,y,z in [(-34,-34,0),(2,-34,0),(-34,2,0),(2,2,0),(-34,-34,33),(2,-34,33),(-16,-16,66)]: o+=caja(x,y,z,33,33,32,'#e0913a')
    elif t=='Análisis y tableros':
        o+=caja(-52,-24,-4,104,48,5,'#ffffff')
        for k,h in enumerate(sorted(r.sample(range(22,92),4))): o+=caja(-46+k*25,-12,1,18,24,h,['#7fb0ff','#ffc21a','#ff8f3a','#35c99a'][k])
    elif t=='Ciencia de datos e IA':
        N=[(48,40),(48,78),(48,116),(104,28),(104,62),(104,96),(104,130),(160,52),(160,104),(204,78)]
        L=[(a,b) for a in range(3) for b in range(3,7)]+[(a,b) for a in range(3,7) for b in (7,8)]+[(7,9),(8,9)]
        o+=''.join(f'<path d="M{N[a][0]} {N[a][1]}L{N[b][0]} {N[b][1]}" stroke="#fff" stroke-opacity="{r.choice([.25,.4,.85])}" stroke-width="{r.choice([1.5,2,3])}"/>' for a,b in L)
        o+=''.join(f'<circle cx="{x+2}" cy="{y+4}" r="11" fill="#0004"/><circle cx="{x}" cy="{y}" r="11" fill="{c}"/><circle cx="{x-3.5}" cy="{y-4}" r="3.500" fill="#fff" fill-opacity=".75"/>' for (x,y),c in zip(N,['#8fd3ff']*3+['#ffc21a']*4+['#ff8f3a']*2+['#35e0a5']))
    elif t=='Programación y bases de datos':
        for k,c in enumerate(['#ff8f3a','#ffc21a','#dff7f3']):
            y=112-k*32; o+=f'<path d="M68 {y-22}v22a52 17 0 0 0 104 0v-22z" fill="{_m(c,-.2)}"/><ellipse cx="120" cy="{y-22}" rx="52" ry="17" fill="{_m(c,.25)}"/><circle cx="84" cy="{y+1}" r="3.500" fill="#0b2a63"/><circle cx="96" cy="{y+4}" r="3.500" fill="#0b2a63"/>'
    elif t=='Sistemas y seguridad':
        for k in range(4):
            o+=caja(-34,-34,k*24-6,68,68,19,'#8fa6c9'); X=lambda x:pt(x,34,k*24+3).split()
            o+=''.join(f'<circle cx="{X(-26+j*11)[0]}" cy="{X(-26+j*11)[1]}" r="3" fill="{r.choice(["#35e0a5","#35e0a5","#ffc21a"])}"/>' for j in range(3))
    else:
        o+=caja(-62,-18,-10,40,36,34,'#ffc21a')+caja(-20,-18,-10,40,36,58,'#ffffff')+caja(22,-18,-10,40,36,22,'#7fb0ff')
    if t=='Inventarios': o=f'<g transform="translate(24 30) scale(.8)">{o}</g>'
    return f'<svg viewBox="0 0 240 150" aria-hidden="true"><ellipse cx="120" cy="128" rx="92" ry="17" fill="#0003"/>{o}</svg>'
