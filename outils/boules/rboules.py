import asyncio,base64,subprocess,time
from playwright.async_api import async_playwright
from PIL import Image
D='/home/claude/battledock.github.io/assets/boules/'
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8798','--bind','127.0.0.1','--directory','/tmp/bg'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
            pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
            await pg.goto('http://127.0.0.1:8798/b.html');await pg.wait_for_function('window.pret',timeout=20000);pg.set_default_timeout(500000)
            o=await pg.evaluate('rendre()');print(errs)
    finally:srv.kill()
    for k,u in o.items():open(D+k+'.webp','wb').write(base64.b64decode(u.split(',')[1]))
    s=Image.new('RGB',(1280,640),(20,26,70))
    for i,k in enumerate(o):
        im=Image.open(D+k+'.webp').convert('RGBA');s.paste(im,((i%4)*320,(i//4)*320),im)
    s.save('/tmp/planche.png')
asyncio.run(main())
