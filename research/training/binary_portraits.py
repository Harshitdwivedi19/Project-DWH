from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageOps
import numpy as np
from pathlib import Path
font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf',10)
for name,box,poly in [('me',(91,133,241,260),[(100,253),(101,232),(111,217),(137,207),(136,199),(128,191),(126,181),(130,172),(124,160),(129,149),(145,143),(169,142),(184,148),(193,158),(191,179),(185,192),(184,205),(202,211),(221,222),(234,245),(235,260),(100,260)]),('me1',(88,99,240,230),[(95,230),(97,207),(109,191),(137,178),(135,166),(133,153),(132,139),(134,125),(143,113),(158,108),(174,109),(185,117),(188,130),(186,148),(188,156),(181,169),(180,178),(208,189),(225,202),(235,230)])]:
 im=Image.open('/mnt/data/'+name+'.webp').convert('RGB'); w,h=im.size; sx=w/337; sy=h/450
 mask=Image.new('L',im.size); ImageDraw.Draw(mask).polygon([(round(x*sx),round(y*sy)) for x,y in poly],fill=255); mask=mask.filter(ImageFilter.GaussianBlur(2)); b=tuple(round(v*(sx if i%2==0 else sy)) for i,v in enumerate(box)); im=im.crop(b); mask=mask.crop(b)
 W,H=900,round(900*im.height/im.width); cols,rows=W//7,H//10
 gray=ImageOps.autocontrast(im.convert('L'),cutoff=1).resize((cols,rows),Image.Resampling.LANCZOS); a=mask.resize((cols,rows),Image.Resampling.LANCZOS); rgb=im.resize((cols,rows)); out=Image.new('RGBA',(W,H)); d=ImageDraw.Draw(out); rng=np.random.default_rng(42)
 for y in range(rows):
  for x in range(cols):
   alpha=a.getpixel((x,y)); v=gray.getpixel((x,y))/255
   if alpha<35: continue
   # tonal glyphs retain photographic luminance, with a low-level silhouette floor
   lum=int(55+200*v**.75); color=(int(lum*.88),int(lum*.96),lum,alpha)
   d.text((x*7,y*10),str(rng.integers(2)),font=font,fill=color,stroke_width=0)
 out.save('/mnt/data/'+('binary-side' if name=='me' else 'binary-front')+'.png')
 if name=='me': side=out
 else: front=out
bg=Image.new('RGBA',(1200,850),'#111318'); side.thumbnail((650,650)); front.thumbnail((760,760)); bg.alpha_composite(side,(60,90)); bg.alpha_composite(front,(480,75)); bg.convert('RGB').save('/mnt/data/binary-portrait-study.jpg',quality=94)
