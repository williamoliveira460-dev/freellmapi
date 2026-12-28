from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess,base64,sys,shutil
Path("frames").mkdir(exist_ok=True)
js=subprocess.check_output(['node_modules/.bin/esbuild','film.js','--bundle','--minify']).decode()
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=shutil.which('chromium') or next((c for c in ['/opt/pw-browsers/chromium'] if Path(c).is_file()),None),args=['--enable-unsafe-swiftshader'])
 a=b.new_page();a.on('pageerror',lambda e:print(e));a.set_content(Path('Pingo/src/index.html').read_text().replace('/*APP*/',js.replace('</script','<\\/script')))
 for i in list(map(int,sys.argv[1:])) or range(840):
  Path('frames/%03d.jpg'%i).write_bytes(base64.b64decode(a.evaluate('n=>frame(n)',i)))
 b.close()
