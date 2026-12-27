import sys
from PIL import Image, ImageDraw, ImageFont
font_path, icon_path, shot_path, out = sys.argv[1:5]
W,H=1600,900
BG=(13,14,20); GRID=(24,26,34); CARD=(22,26,38); BORDER=(44,50,66)
WHITE=(240,242,246); GRAY=(150,156,170); ORANGE=(255,184,76); BLUE=(88,170,255)
img=Image.new("RGB",(W,H),BG); d=ImageDraw.Draw(img)
for x in range(0,W,40): d.line([(x,0),(x,H)],fill=GRID)
for y in range(0,H,40): d.line([(0,y),(W,y)],fill=GRID)
def F(size,w):
    f=ImageFont.truetype(font_path,size); f.set_variation_by_axes([32 if size>=60 else 14,w]); return f
icon=Image.open(icon_path).convert("RGBA").resize((64,64))
b=Image.new("RGBA",(64,64),(255,255,255,255)); b.alpha_composite(icon); img.paste(b.convert("RGB"),(80,70))
d.text((162,102),"inya.tv",font=F(40,700),fill=WHITE,anchor="lm")
d.text((80,200),"40 REELS · DEC 27 TO JAN 17",font=F(26,600),fill=ORANGE,anchor="lm")
d.text((80,275),"Three weeks",font=F(64,850),fill=WHITE,anchor="lm")
d.text((80,350),"of content.",font=F(64,850),fill=WHITE,anchor="lm")
d.text((80,425),"Scheduled.",font=F(64,850),fill=ORANGE,anchor="lm")
shot=Image.open(shot_path).convert("RGB")
sw=800; sh=int(shot.height*sw/shot.width); shot=shot.resize((sw,sh),Image.LANCZOS)
m=Image.new("L",(sw,sh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,sw-1,sh-1],radius=16,fill=255)
sx=720; sy=(H-sh)//2-20
d.rounded_rectangle([sx-2,sy-2,sx+sw+1,sy+sh+1],radius=18,outline=BORDER,width=3)
img.paste(shot,(sx,sy),m)
steps=["Run 3 weeks","Analyze","Improve","Repeat"]
bw=275; bh=64
for i,st in enumerate(steps):
    x=80+(i%2)*(bw+20); y=500+(i//2)*(bh+18)
    fill=ORANGE if i==3 else CARD
    d.rounded_rectangle([x,y,x+bw,y+bh],radius=14,fill=fill,outline=None if i==3 else BORDER,width=2)
    d.text((x+24,y+bh/2),f"{i+1}  {st}",font=F(26,700),fill=(20,20,24) if i==3 else WHITE,anchor="lm")
d.text((80,700),"Times from research on peak Instagram hours",font=F(24,400),fill=GRAY,anchor="lm")
S=52; Z=S*4
stops=[(254,218,117),(250,126,30),(214,41,118),(150,47,191),(79,91,213)]
grad=Image.new("RGBA",(Z,Z)); gp=grad.load()
for yy in range(Z):
    for xx in range(Z):
        t=min((xx+(Z-yy))/(2*Z),0.9999); i=int(t*4); f=t*4-i; a,c=stops[i],stops[i+1]
        gp[xx,yy]=tuple(int(a[k]+(c[k]-a[k])*f) for k in range(3))+(255,)
mm=Image.new("L",(Z,Z),0); ImageDraw.Draw(mm).rounded_rectangle([0,0,Z-1,Z-1],radius=int(Z*.24),fill=255)
g=Image.new("RGBA",(Z,Z),(0,0,0,0)); g.paste(grad,(0,0),mm); gd=ImageDraw.Draw(g); w=int(Z*.075); c=Z//2
gd.rounded_rectangle([int(Z*.2)]*2+[int(Z*.8)]*2,radius=int(Z*.17),outline="white",width=w)
r=int(Z*.15); gd.ellipse([c-r,c-r,c+r,c+r],outline="white",width=w)
rd=int(Z*.045); dx,dy=int(Z*.655),int(Z*.345); gd.ellipse([dx-rd,dy-rd,dx+rd,dy+rd],fill="white")
g=g.resize((S,S),Image.LANCZOS); fy=815; img.paste(g,(80,fy-S//2),g)
d.text((80+S+16,fy),"@inya.tv",font=F(30,700),fill=WHITE,anchor="lm")
hx=80+S+16+d.textlength("@inya.tv",font=F(30,700))+16
d.text((hx,fy),"New 3D reels on AI and tech, every day",font=F(26,400),fill=GRAY,anchor="lm")
img.save(out)
