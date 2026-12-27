import sys
from PIL import Image, ImageDraw, ImageFont
font_path, icon_path, out = sys.argv[1:4]
W,H=1080,1350
BG=(13,14,20); GRID=(24,26,34); CARD=(22,26,38); BORDER=(44,50,66)
WHITE=(240,242,246); GRAY=(150,156,170); ORANGE=(255,184,76); BLUE=(88,170,255)
img=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(img)
for x in range(0,W,40): d.line([(x,0),(x,H)],fill=GRID)
for y in range(0,H,40): d.line([(0,y),(W,y)],fill=GRID)
def F(size,w):
    f=ImageFont.truetype(font_path,size)
    f.set_variation_by_axes([32 if size>=60 else 14, min(w,900)])
    return f
icon=Image.open(icon_path).convert("RGBA").resize((72,72))
bgw=Image.new("RGBA",(72,72),(255,255,255,255)); bgw.alpha_composite(icon)
img.paste(bgw.convert("RGB"),(80,80))
d.text((170,116),"inya.tv",font=F(44,700),fill=WHITE,anchor="lm")
d.text((80,230),"TECH BREAKDOWN",font=F(30,600),fill=ORANGE,anchor="lm")
d.text((80,325),"What's under",font=F(96,850),fill=WHITE,anchor="lm")
d.text((80,440),"the hood.",font=F(96,850),fill=ORANGE,anchor="lm")
d.text((80,530),"The stack behind every reel",font=F(34,400),fill=GRAY,anchor="lm")
rows=[("Brain","Claude Code skills"),("Agents","5 subagents: plan, check, build, review, write"),
("Video","Three.js + HyperFrames, 1080 × 1920"),("Voice","Chatterbox, local open source TTS"),
("Sound","CC0 music + SFX, mixed with ffmpeg"),("Site","Astro on Cloudflare Pages")]
y=600
for k,v in rows:
    d.rounded_rectangle([80,y,1000,y+78],radius=14,fill=CARD,outline=BORDER,width=2)
    d.text((110,y+39),k,font=F(30,700),fill=BLUE,anchor="lm")
    d.text((270,y+39),v,font=F(30,500),fill=WHITE,anchor="lm")
    y+=92
d.rounded_rectangle([80,y+8,1000,y+86],radius=14,fill=ORANGE)
d.text((110,y+47),"No paid APIs. Nothing posts by itself.",font=F(32,700),fill=(20,20,24),anchor="lm")
S=56; g=Image.new("RGBA",(S*4,S*4),(0,0,0,0))
import math
grad=Image.new("RGBA",(S*4,S*4))
stops=[(254,218,117),(250,126,30),(214,41,118),(150,47,191),(79,91,213)]
gp=grad.load()
for yy in range(S*4):
    for xx in range(S*4):
        t=min(max(((S*4-yy)+xx)/(S*8)*0+((xx+(S*4-yy))/(S*8)),0),0.9999)
        i=int(t*(len(stops)-1)); f=t*(len(stops)-1)-i
        a,b=stops[i],stops[i+1]
        gp[xx,yy]=tuple(int(a[k]+(b[k]-a[k])*f) for k in range(3))+(255,)
mask=Image.new("L",(S*4,S*4),0); md=ImageDraw.Draw(mask)
md.rounded_rectangle([0,0,S*4-1,S*4-1],radius=int(S*4*0.24),fill=255)
g.paste(grad,(0,0),mask)
gd=ImageDraw.Draw(g); w=int(S*4*0.075); c=S*2
gd.rounded_rectangle([int(S*4*0.2),int(S*4*0.2),int(S*4*0.8),int(S*4*0.8)],radius=int(S*4*0.17),outline="white",width=w)
r=int(S*4*0.15); gd.ellipse([c-r,c-r,c+r,c+r],outline="white",width=w)
rd=int(S*4*0.045); dx,dy=int(S*4*0.655),int(S*4*0.345); gd.ellipse([dx-rd,dy-rd,dx+rd,dy+rd],fill="white")
g=g.resize((S,S),Image.LANCZOS)
img.paste(g,(80,1290-S//2),g)
d.text((80+S+18,1290),"@inya.tv",font=F(32,700),fill=WHITE,anchor="lm")
hx=80+S+18+d.textlength("@inya.tv",font=F(32,700))+18
d.text((hx,1290),"New 3D reels on AI and tech, every day",font=F(28,400),fill=GRAY,anchor="lm")
img.save(out)
