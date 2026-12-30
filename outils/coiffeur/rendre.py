# python3 rendre.py : refait le décor du salon (les visages : visages.py)
import asyncio,base64,sys,pathlib,time
from playwright.async_api import async_playwright
ICI=pathlib.Path(__file__).resolve().parent;OUT=ICI.parent.parent/'assets'/'coiffeur'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
        pg=await b.new_page();await pg.goto((ICI/'rendu.html').as_uri());pg.set_default_timeout(0)
        def ecrire(n,d):(OUT/n).write_bytes(base64.b64decode(d.split(',')[1]));print(n,(OUT/n).stat().st_size,time.strftime('%T'),flush=True)
        await pg.evaluate("rendre('salon',1236,2580,{})");ecrire('salon.webp',await pg.evaluate("sortie(1030,2150,'image/webp',.9)"))
        await b.close()
asyncio.run(main())
