import asyncio,base64,subprocess,sys,time
from playwright.async_api import async_playwright
async def main():
    srv=subprocess.Popen(['python3','-m','http.server','8799','--bind','127.0.0.1','--directory','/tmp/bg'],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
    try:
        async with async_playwright() as p:
            b=await p.chromium.launch(args=['--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist'])
            for n in sys.argv[1:]:
                pg=await b.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
                await pg.goto('http://127.0.0.1:8799/index.html');await pg.wait_for_function('window.pret',timeout=20000)
                pg.set_default_timeout(400000);t=time.time()
                u=await pg.evaluate(f'rendre("{n}")')
                open(f'/tmp/bg/{n}.webp','wb').write(base64.b64decode(u.split(',')[1]));print(n,int(time.time()-t),'s',errs[:3]);await pg.close()
    finally:srv.kill()
asyncio.run(main())
