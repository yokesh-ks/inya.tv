import re
p='scene_body.js'; s=open(p).read()
def sub(a,b,n=1):
    global s
    assert s.count(a)>=1,a
    s=s.replace(a,b,n)
def cam(start,new):
    global s
    lines=s.split("\n")
    i=[j for j,l in enumerate(lines) if l.strip().startswith("{ t: "+start+",")]
    assert len(i)==1,(start,i); lines[i[0]]="  { t: %s, %s },"%(start,new); s="\n".join(lines)
sub("pop(PROMPT, t, -.3, E.walks)","pop(PROMPT, t, -.3, E.once - .2)")
cam("E.done - .2","p: V(.2, 2.2, 6.2), l: V(-.4, .8, .8), f: 36, g: .8")
cam("E.norun - .3","p: V(.3, 2.1, 5.2), l: V(-.5, .8, .7), f: 36, g: .9")
cam("E.never - .2","p: V(-.3, 2.3, 5.6), l: V(-.6, .7, .9), f: 34, g: 1.0")
cam("E.readerr - .2","p: chase(4.8, 2.6, -.09), l: heroL(.55), f: 38, g: .9")
cam("E.writes - .2","p: chase(5.0, 2.5, -.09), l: heroL(.6), f: 40, g: 1.0")
cam("E.month - .3","p: chase(5.0, 2.7, -.1), l: heroL(.6), f: 40, g: 1.0")
cam("E.mistake - .1","p: V(5.0, 2.2, 3.4), l: V(1.9, .85, .45), f: 34, g: .5")
cam("E.changed - .3","p: push([5.0, 2.2, 3.8], [4.6, 2.0, 3.3], E.changed, E.nothing), l: V(2.4, .9, .35), f: 36, g: .9")
sub("[E.third - .2, 1], [E.test + .5, 1.19]","[E.test - .3, 1], [E.test + .6, 1.19]")
sub("[E.five + 1.5, 15.75]","[E.five - .2, 15.75]")
sub('}, -.62, 1.55, 0, STOP, "5")','}, -1.15, 1.75, -.45, STOP, "5")')
sub("pop(METER, t, E.money - .4, E.week - .3)","pop(METER, t, E.money - .4, E.writes2 - .3)")
sub("V(-1.55, 1.2, -2.0), u)","V(-1.55, 1.85, -2.0), u)")
sub("z.scale.setScalar(.4 + u * .8)","z.scale.setScalar(.3 + u * .5)")
# labels: give short lines enough time
def ov(match,new):
    global s
    lines=s.split("\n"); i=[j for j,l in enumerate(lines) if l.startswith("O(") and match in l]
    assert len(i)==1,(match,i); lines[i[0]]=new; s="\n".join(lines)
ov('stamp("NEVER")','O(stamp("NEVER"), E.neverrun, E.neverrun + .65, FX(540, 450), { slam: 1, rot: 7 });')
ov('"A LOOP WITH NO WAY TO STOP"','O(lab("LOOP WITH NO STOP", "red wide"), E.neverrun + .75, E.money - .1, TOP);')
ov('"EVERY LAP COSTS MONEY"','O(lab("COSTS MONEY", "yel wide"), E.money, E.breaks - .1, TOP);')
ov('"EVERY LAP CAN BREAK THINGS"','O(lab("BREAKS THINGS", "red wide"), E.breaks, E.morning - .1, TOP);')
ov('"A HARD LIMIT"','O(lab("LIMIT IT", "yel big"), E.limit - .7, E.five - .1, TOP);')
ov('"THEN ASK YOU"','O(mk("ASK YOU", "green wide"), E.asks - .35, E.stopc + .15, TOP);')
ov('"STOP CONDITION"), E.stopc','O(name("THAT\'S THE", "STOP CONDITION"), E.stopc + .25, E.week - .1, TOP);')
ov('"BUGS FIXED OVER LUNCH"','O(mk("SMALL BUGS", "green wide"), E.lunch - 1.0, E.month - .1, TOP);')
ov('"YOU READ A FEW"','O(lab("A FEW", "cyan wide"), E.few - .5, E.skim - .1, TOP);')
ov('"YOU STOPPED READING"','O(mx("YOU STOPPED READING", "red wide"), E.weeks - .9, E.ifone + .2, TOP);')
ov('mk("IT STOPS AND ASKS"','O(mk("IT STOPS AND ASKS", "green wide"), E.knows, E.weeks - 1.0, TOP);')
ov('tag("ONE PROMPT"), E.ifone','O(tag("ONE PROMPT"), E.ifone + .3, E.giveloop - .1, TOP);')
open(p,'w').write(s)
b=open('build.py').read().replace('FIX = {"handed": "hand it", "view": "few"}','FIX = {"handed": "hand it", "view": "few", "ai1": "AI one"}')
open('build.py','w').write(b)
