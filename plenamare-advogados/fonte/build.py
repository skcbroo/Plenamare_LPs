"""Monta site/index.html a partir de fonte/index.src.html.
Insere a logomarca (sprite.svg) e os ícones usados na página (pasta icones, Phosphor Bold, licença MIT).
Uso: python3 fonte/build.py  (rodar a partir da pasta do repositório)"""
import re, os
base=os.path.dirname(os.path.abspath(__file__))
src=open(os.path.join(base,'index.src.html'),encoding='utf-8').read()
sp=open(os.path.join(base,'sprite.svg'),encoding='utf-8').read()
syms=''
for n in sorted(set(re.findall(r'#i-([a-z-]+)',src))):
    svg=open(os.path.join(base,'icones',f'{n}-bold.svg'),encoding='utf-8').read()
    inner=re.search(r'<svg[^>]*>(.*)</svg>',svg,re.S).group(1)
    syms+=f'<symbol id="i-{n}" viewBox="0 0 256 256"><g fill="currentColor">{inner}</g></symbol>'
out=src.replace('<!--SPRITE-->',sp.replace('</defs></svg>',syms+'</defs></svg>'))
dst=os.path.join(base,'..','site','index.html')
open(dst,'w',encoding='utf-8').write(out); print('site/index.html atualizado,',len(out)//1024,'KB')
