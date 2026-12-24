p='scene_body.js'; s=open(p).read().split("\n")
def cam(start,new):
    i=[j for j,l in enumerate(s) if l.strip().startswith("{ t: "+start+",")]
    assert len(i)==1,(start,i); s[i[0]]="  { t: %s, %s },"%(start,new)
cam("E.norun - .3","p: V(.1, 2.2, 5.6), l: V(-.85, .8, .9), f: 36, g: .9")
cam("E.never - .2","p: V(-.6, 2.3, 5.9), l: V(-.9, .7, 1.1), f: 36, g: 1.0")
cam("E.third - .3","p: V(-.6, 2.4, 5.8), l: V(.45, .7, .5), f: 37, g: 1.0")
cam("E.changed - .3","p: push([5.5, 2.3, 4.0], [5.1, 2.1, 3.5], E.changed, E.nothing), l: V(2.65, .9, .25), f: 37, g: .9")
s="\n".join(s)
a='}, -1.15, 1.75, -.45, STOP, "5")'; assert a in s; s=s.replace(a,'}, -1.15, 1.45, -.45, STOP, "5")')
a='E.five, E.quits - .2, TOP);'; assert a in s; s=s.replace(a,'E.five, E.quits - .2, LOW);')
open(p,'w').write(s)
