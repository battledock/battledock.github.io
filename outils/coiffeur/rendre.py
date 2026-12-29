# python3 rendre.py [salon|tetes] : refait les images de assets/coiffeur/
import asyncio,base64,sys,pathlib,time
from playwright.async_api import async_playwright
ICI=pathlib.Path(__file__).resolve().parent;OUT=ICI.parent.parent/'assets'/'coiffeur'
def lin(h):return [(int(h[i:i+2],16)/255)**2.2 for i in (0,2,4)]
TETES={'karim':dict(peau=lin('c98a66'),iris=lin('5a3a22'),levre=lin('a9584e'),barbe=1,femme=0),
 'sofia':dict(peau=lin('dca27e'),iris=lin('5a7a34'),levre=lin('bc4a50'),barbe=0,femme=1),
 'lea':dict(peau=lin('8e5a3e'),iris=lin('4a2c18'),levre=lin('8e3c40'),barbe=0,femme=1),
 'marcel':dict(peau=lin('d69a7a'),iris=lin('4a86b0'),levre=lin('a86258'),barbe=.7,femme=0)}
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page();await pg.goto((ICI/'rendu.html').as_uri());pg.set_default_timeout(0)
        def ecrire(n,d):(OUT/n).write_bytes(base64.b64decode(d.split(',')[1]));print(n,(OUT/n).stat().st_size,time.strftime('%T'),flush=True)
        quoi=sys.argv[1:] or ['salon','tetes']
        if 'salon' in quoi:
            await pg.evaluate("rendre('salon',1236,2580,{})");ecrire('salon.webp',await pg.evaluate("sortie(1030,2150,'image/webp',.9)"))
        if 'tetes' in quoi:
            for n,u in (list(TETES.items())[:1] if "essai" in sys.argv else TETES.items()):
                for suf,s in (('',0),('-content',1)):
                    await pg.evaluate("([u])=>rendre('tete',1400,1610,u)",[dict(u,sourire=s)]);ecrire(f'{n}{suf}.webp',await pg.evaluate("sortie(900,1035,'image/webp',.92)"))
        await b.close()
asyncio.run(main())
