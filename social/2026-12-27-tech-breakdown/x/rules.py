import sys
from PIL import Image, ImageDraw, ImageFont
font_path, icon_path, out = sys.argv[1:4]
W,H=1600,900
BG=(13,14,20); GRID=(24,26,34); CARD=(22,26,38); BORDER=(44,50,66)
WHITE=(240,242,246); GRAY=(150,156,170); ORANGE=(255,184,76); BLUE=(88,170,255)
img=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(img)
for x in range(0,W,40): d.line([(x,0),(x,H)],fill=GRID)
for y in range(0,H,40): d.line([(0,y),(W,y)],fill=GRID)
def F(size,w):
    f=ImageFont.truetype(font_path,size); f.set_variation_by_axes([32 if size>=60 else 14,w]); return f
icon=Image.open(icon_path).convert("RGBA").resize((64,64))
b=Image.new("RGBA",(64,64),(255,255,255,255)); b.alpha_composite(icon); img.paste(b.convert("RGB"),(90,80))
d.text((172,112),"inya.tv",font=F(40,700),fill=WHITE,anchor="lm")
d.text((90,210),"TWO RULES FOR MY AI VIDEO PIPELINE",font=F(28,600),fill=ORANGE,anchor="lm")
d.text((90,300),"The agents do the work.",font=F(76,850),fill=WHITE,anchor="lm")
d.text((90,395),"I decide what goes out.",font=F(76,850),fill=ORANGE,anchor="lm")
cards=[("01","No paid APIs","Everything runs on free or","open source tools."),
("02","Nothing posts by itself","Every reel ends as a finished","folder. I upload it myself.")]
x=90
for n,t,l1,l2 in cards:
    d.rounded_rectangle([x,480,x+690,720],radius=18,fill=CARD,outline=BORDER,width=2)
    d.text((x+36,530),n,font=F(34,700),fill=BLUE,anchor="lm")
    d.text((x+100,530),t,font=F(38,700),fill=WHITE,anchor="lm")
    d.text((x+36,610),l1,font=F(32,400),fill=GRAY,anchor="lm")
    d.text((x+36,660),l2,font=F(32,400),fill=GRAY,anchor="lm")
    x+=730
S=52; Z=S*4
stops=[(254,218,117),(250,126,30),(214,41,118),(150,47,191),(79,91,213)]
grad=Image.new("RGBA",(Z,Z)); gp=grad.load()
for yy in range(Z):
    for xx in range(Z):
        t=min((xx+(Z-yy))/(2*Z),0.9999); i=int(t*4); f=t*4-i; a,c=stops[i],stops[i+1]
        gp[xx,yy]=tuple(int(a[k]+(c[k]-a[k])*f) for k in range(3))+(255,)
m=Image.new("L",(Z,Z),0); ImageDraw.Draw(m).rounded_rectangle([0,0,Z-1,Z-1],radius=int(Z*.24),fill=255)
g=Image.new("RGBA",(Z,Z),(0,0,0,0)); g.paste(grad,(0,0),m); gd=ImageDraw.Draw(g); w=int(Z*.075); c=Z//2
gd.rounded_rectangle([int(Z*.2)]*2+[int(Z*.8)]*2,radius=int(Z*.17),outline="white",width=w)
r=int(Z*.15); gd.ellipse([c-r,c-r,c+r,c+r],outline="white",width=w)
rd=int(Z*.045); dx,dy=int(Z*.655),int(Z*.345); gd.ellipse([dx-rd,dy-rd,dx+rd,dy+rd],fill="white")
g=g.resize((S,S),Image.LANCZOS); img.paste(g,(90,810-S//2),g)
d.text((90+S+16,810),"@inya.tv",font=F(30,700),fill=WHITE,anchor="lm")
hx=90+S+16+d.textlength("@inya.tv",font=F(30,700))+16
d.text((hx,810),"New 3D reels on AI and tech, every day",font=F(28,400),fill=GRAY,anchor="lm")
img.save(out)
