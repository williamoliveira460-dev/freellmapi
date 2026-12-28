"""Inicia um projeto independente e renderiza planos do Pingo."""
import argparse, base64, json, shutil, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
p = argparse.ArgumentParser(description=__doc__)
p.add_argument('acao', choices=['novo','mapa','previa','filme'])
p.add_argument('projeto',type=Path)
p.add_argument('--quadros',nargs='+',type=int)
p.add_argument('--saida',default='resultado')
a=p.parse_args()
d=a.projeto.resolve()
if a.acao=='novo':
    if d.exists(): p.error('Escolha uma pasta nova para preservar o projeto existente.')
    shutil.copytree(ROOT/'assets/modelo',d)
    shutil.copy(ROOT/'assets/LICENSE-Three.txt',d)
    print('Edite',d/'planos.json')
    raise SystemExit
conf=json.loads((d/'planos.json').read_text(encoding='utf-8'))
fps=conf['fps']
if type(fps)!=int or not 1<=fps<=120 or not conf['planos']:p.error('Confira fps e planos.')
timeline=[]
starts=[]
for i,plano in enumerate(conf['planos'],1):
    n=plano['quadros']
    if type(n)!=int or n<1:p.error('Duração inválida.')
    starts.append(len(timeline))
    print(f"{i:02}   {len(timeline):04}–{len(timeline)+n-1:04}    {plano['movimento']} / {plano['expressao']} / {plano['camera']}")
    timeline.extend(dict(plano=plano,local=j,fps=fps) for j in range(n))
print(f'{len(timeline)} quadros · {len(timeline)/fps:.3f} s')
if a.acao=='mapa':raise SystemExit
if a.acao=='filme' and a.quadros:p.error('Para quadros avulsos, use previa.')
indices=range(len(timeline)) if a.acao=='filme' else (a.quadros or starts)
if any(i<0 or i>=len(timeline) for i in indices):p.error('Quadro fora da duração.')
out=d/a.saida
if out.exists():p.error('A pasta de saída já existe. Escolha --saida outra-pasta.')
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or next((c for c in ['/opt/pw-browsers/chromium'] if Path(c).is_file()),None),args=['--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.route('**/*',lambda route:route.abort())
    page.set_content((d/'index.html').read_text(encoding='utf-8'))
    page.add_script_tag(path=str(d/'three.min.js'))
    page.add_script_tag(content='(()=>{const T=window.THREE;'+(d/'ator.js').read_text(encoding='utf-8')+'})();')
    out.mkdir(parents=True)
    for i in indices:
        raw=page.evaluate('args=>window.quadro(args)',timeline[i])
        (out/f'{i:04}.jpg').write_bytes(base64.b64decode(raw))
    browser.close()
if a.acao=='filme':
    cmd=['ffmpeg','-v','error','-framerate',str(fps),'-i',str(out/'%04d.jpg')]
    if (d/'Mix.wav').exists():cmd+=['-i',str(d/'Mix.wav'),'-af','apad','-c:a','aac','-b:a','192k','-shortest']
    filtros=['format=yuv420p']
    if (d/'Pingo.ass').exists():filtros.append('ass=Pingo.ass')
    subprocess.run(cmd+['-vf',','.join(filtros),'-c:v','libx264','-crf','16','-movflags','+faststart',str(out/'Pingo.mp4')],cwd=d,check=True)
print(out)
