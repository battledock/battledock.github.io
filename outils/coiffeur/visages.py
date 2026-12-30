# python3 visages.py : les clients, illustrés dans le style des joueurs de pétanque
import asyncio,base64,pathlib,random
from playwright.async_api import async_playwright
OUT=pathlib.Path(__file__).resolve().parent.parent.parent/'assets'/'coiffeur'
G={'karim':dict(peau=('#e8b08a','#c4805c','#8c4e3c'),iris='#5a3a22',levre='#9c5048',sourcil='#241410',femme=0,barbe='#2a1812',cape=('#b8433a','#6e2436')),
 'sofia':dict(peau=('#ffdcc2','#eeb08e','#b86c5c'),iris='#4f7a3a',levre='#c43c50',sourcil='#2a1a18',femme=1,barbe=None,cape=('#2f8f8a','#123c52')),
 'lea':dict(peau=('#c4875c','#9c5e3e','#64342a'),iris='#3c2214',levre='#a03448',sourcil='#1c0e0a',femme=1,barbe=None,cape=('#5a4a9a','#261e52')),
 'marcel':dict(peau=('#f6c4a4','#dc9878','#a45c4c'),iris='#4a7eaa',levre='#a8605a',sourcil='#e8e2da',femme=0,barbe='moustache',cape=('#3a5a94','#141f44'))}
def svg(n,g,joie):
    c,m,s=g['peau'];f=g['femme'];r=random.Random(7)
    X=lambda v:200+v;Y=lambda v:170+v
    def p(d,**k):return f'<path d="{d}" '+' '.join(f'{a.replace("_","-")}="{b}"' for a,b in k.items())+'/>'
    def P(cmd):  # coordonnées de tête
        out=[];it=iter(cmd.split())
        for t in it:
            if t.isalpha():out.append(t)
            else:out.append(f'{X(float(t))} {Y(float(next(it)))}')
        return ' '.join(out)
    o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 460" width="900" height="1035"><defs>',
     f'<radialGradient id="p" cx="{X(-30)}" cy="{Y(-45)}" r="175" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{c}"/><stop offset=".6" stop-color="{m}"/><stop offset="1" stop-color="{s}"/></radialGradient>',
     f'<linearGradient id="cou" x1="0" y1="{Y(60)}" x2="0" y2="{Y(128)}" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{s}"/><stop offset="1" stop-color="{m}"/></linearGradient>',
     f'<linearGradient id="v" x1="40" y1="{Y(110)}" x2="360" y2="460" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="{g["cape"][0]}"/><stop offset="1" stop-color="{g["cape"][1]}"/></linearGradient>',
     '<filter id="f" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="5"/></filter></defs>']
    cw=34 if f else 43
    o.append(p(P(f'M {-cw} 55 L {-cw-3} 128 Q 0 150 {cw+3} 128 L {cw} 55 Z'),fill='url(#cou)'))
    o.append(p(P('M -178 290 C -168 176 -122 142 -52 122 Q 0 152 52 122 C 122 142 168 176 178 290 Z'),fill='url(#v)'))
    for k in (-3,-2,-1,1,2,3):o.append(p(P(f'M {k*17} {146-abs(k)*5} Q {k*34} 210 {k*46} 290'),fill='none',stroke='#fff',stroke_opacity='.1',stroke_width='7',stroke_linecap='round'))
    o.append(p(P(f'M {-cw-9} 119 Q 0 {150} {cw+9} 119 L {cw+6} 130 Q 0 163 {-cw-6} 130 Z'),fill='#f3e3d0'))
    for e in (-1,1):
        o.append(p(P(f'M {e*74} -24 C {e*98} -34 {e*102} 6 {e*88} 20 C {e*82} 30 {e*74} 24 {e*72} 14 Z'),fill=m))
        o.append(p(P(f'M {e*80} -14 C {e*92} -18 {e*92} 4 {e*82} 12'),fill='none',stroke=s,stroke_width='3',stroke_linecap='round'))
    jx=56 if f else 66
    face=P(f'M -80 -30 C -80 -92 -48 -122 0 -122 C 48 -122 80 -92 80 -30 C 80 14 74 40 {jx} 66 C 44 92 22 108 0 108 C -22 108 -44 92 {-jx} 66 C -74 40 -80 14 -80 -30 Z')
    o.append(p(face,fill='url(#p)'))
    o.append(f'<clipPath id="k"><path d="{face}"/></clipPath><g clip-path="url(#k)">')
    o.append(p(P('M 92 -90 C 58 -40 70 40 20 112 L 100 120 Z'),fill=s,opacity='.38',filter='url(#f)'))
    for e in (-1,1):o.append(f'<ellipse cx="{X(e*45)}" cy="{Y(24)}" rx="17" ry="11" fill="#e0605a" opacity=".22" filter="url(#f)"/>')
    if g['barbe'] and g['barbe']!='moustache':
        o.append(p(P('M -82 0 C -70 40 -50 40 -30 42 Q 0 34 30 42 C 50 40 70 40 82 0 L 90 130 L -90 130 Z'),fill=g['barbe'],opacity='.3'))
        for i in range(700):
            x=r.uniform(-64,64);y=r.uniform(38,106)
            if abs(x)<30 and 48<y<80:continue
            o.append(p(P(f'M {x:.1f} {y:.1f} L {x+x*.02:.1f} {y+3:.1f}'),stroke=g['barbe'],stroke_width='1.1',opacity='.55'))
    o.append('</g>')
    # reflet chaud du couchant sur le bord droit, comme les autres personnages
    o.append(p(P('M 72 -58 C 82 -20 78 30 58 66'),fill='none',stroke='#ffb060',stroke_width='3.5',stroke_linecap='round',opacity='.7'))
    for e in (-1,1):
        x=e*33
        oeil=P(f'M {x-17} -8 Q {x} -23 {x+17} -9 Q {x} 4 {x-17} -8 Z')
        o.append(p(P(f'M {x-18} -16 Q {x} -30 {x+18} -17'),fill='none',stroke=s,stroke_width='2.4',stroke_linecap='round',opacity='.7'))
        o.append(p(oeil,fill='#fbf4ec'));o.append(f'<clipPath id="o{e+1}"><path d="{oeil}"/></clipPath><g clip-path="url(#o{e+1})"><circle cx="{X(x)}" cy="{Y(-10)}" r="8.6" fill="{g["iris"]}"/><circle cx="{X(x)}" cy="{Y(-10)}" r="4.4" fill="#150c08"/><circle cx="{X(x-3)}" cy="{Y(-13)}" r="2.6" fill="#fff"/></g>')
        o.append(p(P(f'M {x-17} -8 Q {x} -23 {x+17} -9'),fill='none',stroke='#24140e',stroke_width='4' if f else '3.2',stroke_linecap='round'))
        if f:o.append(p(P(f'M {x+e*16} -10 L {x+e*22} -16'),stroke='#24140e',stroke_width='3',stroke_linecap='round'))
        o.append(p(P(f'M {e*14} -29 Q {e*34} {-45 if f else -39} {e*56} -31'),fill='none',stroke=g['sourcil'],stroke_width='4.6' if f else '8',stroke_linecap='round'))
    o.append(p(P('M 4 -14 C 6 4 16 18 14 26 C 12 34 2 35 -10 30'),fill='none',stroke=s,stroke_width='3.4',stroke_linecap='round'))
    o.append(f'<ellipse cx="{X(-1)}" cy="{Y(20)}" rx="6" ry="8" fill="{c}" opacity=".8"/>')
    l=g['levre']
    if joie:
        o.append(p(P('M -29 52 Q 0 62 29 52 Q 18 82 0 82 Q -18 82 -29 52 Z'),fill='#6a1e22'))
        o.append(p(P('M -23 55 Q 0 63 23 55 Q 18 66 0 67 Q -18 66 -23 55 Z'),fill='#fff8f0'))
        o.append(p(P('M -15 76 Q 0 68 15 76 Q 0 85 -15 76 Z'),fill='#e07070'))
        o.append(p(P('M -31 51 Q 0 61 31 51'),fill='none',stroke=l,stroke_width='5' if f else '3.4',stroke_linecap='round'))
    else:
        o.append(p(P('M -24 61 Q -12 51 0 56 Q 12 51 24 61 Q 0 66 -24 61 Z'),fill=l))
        o.append(p(P(f'M -24 61 Q 0 {82 if f else 76} 24 61 Q 0 66 -24 61 Z'),fill=l))
        o.append(p(P('M -26 60 Q 0 68 26 60'),fill='none',stroke='#5a2420',stroke_width='2',stroke_linecap='round'))
        o.append(p(P('M -10 71 Q 0 74 10 71'),fill='none',stroke='#fff',stroke_opacity='.45',stroke_width='2.4',stroke_linecap='round'))
    if g['barbe']=='moustache':
        o.append(p(P('M 0 40 C -16 34 -34 46 -50 58 C -36 64 -16 60 0 52 C 16 60 36 64 50 58 C 34 46 16 34 0 40 Z'),fill='#ece6de'))
        for e in (-1,1):
            for k in range(3):o.append(p(P(f'M {e*3} {44+k*3} Q {e*22} {46+k*4} {e*(40-k*5)} {57+k}'),fill='none',stroke='#a8a0a4',stroke_width='1.2'))
            o.append(p(P(f'M {e*40} -4 L {e*56} -9 M {e*40} 2 L {e*54} 4'),fill='none',stroke=s,stroke_width='1.8',stroke_linecap='round'))
        o.append(p(P('M -30 -60 Q 0 -67 30 -60'),fill='none',stroke=s,stroke_width='2',opacity='.6'))
    if f:
        for e in (-1,1):o.append(f'<circle cx="{X(e*85)}" cy="{Y(40)}" r="11" fill="none" stroke="#e8b648" stroke-width="4"/>')
    return ''.join(o)+'</svg>'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        for n,g in G.items():
            for suf,j in (('',0),('-content',1)):
                d=await pg.evaluate("""async s=>{const i=new Image();i.src='data:image/svg+xml;base64,'+s;await i.decode();const c=document.createElement('canvas');c.width=900;c.height=1035;c.getContext('2d').drawImage(i,0,0,900,1035);return c.toDataURL('image/webp',.92)}""",base64.b64encode(svg(n,g,j).encode()).decode())
                (OUT/f'{n}{suf}.webp').write_bytes(base64.b64decode(d.split(',')[1]))
        await b.close()
asyncio.run(main())
