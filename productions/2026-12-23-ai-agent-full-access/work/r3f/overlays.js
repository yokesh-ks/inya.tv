import * as THREE from "three";
import { V, clamp, lerp, eIn, backOut, sm, wpos } from "@toon3d/core/util.js";

export function makeOverlays(E, camera, anchors) {
// ---------- overlays (DOM, projected from 3D anchors)
const ovl = document.getElementById("ovl"), OVS = [];
function O(html, a, b, pos, o = {}) { const d = document.createElement("div"); d.className = "ov"; d.innerHTML = html; ovl.insertBefore(d, document.getElementById("flash")); OVS.push({ d, a, b, pos, o }); return d; }
const _v = new THREE.Vector3();
function A(get, dy = 0, dx = 0) { return () => { _v.copy(get()).project(camera); return [clamp((_v.x + 1) / 2 * 1080 + dx, 280, 760), clamp((1 - _v.y) / 2 * 1920 + dy, 380, 1180)]; }; }
const FX = (x, y) => () => [clamp(x, 280, 760), clamp(y, 380, 1180)];
const lab = (txt, cls = "") => `<div class="lab ${cls}">${txt}</div>`;
const mx = (txt, cls = "") => `<div class="r2"><div class="mk x">\u2715</div>${lab(txt, cls)}</div>`;
const mk = (txt, cls = "") => `<div class="r2"><div class="mk ok">\u2713</div>${lab(txt, cls)}</div>`;
const tag = txt => `<div class="pill tag">${txt}</div>`;
const boardTop = () => V(0, 2.2, -2.6);

// beat 1-2: hook + full access
O(mk("ALL 6 PERMISSIONS GRANTED", "green"), E.check, E.full + 1.6, FX(540, 300));
// beat 3: file badge reads everything
O(lab("READS EVERY FILE", "cyan"), E.reads, E.reads_end + .9, A(() => wpos(anchors.FILEBADGE), -420));
// beat 4: write access
O(mx("WRITE ACCESS TOO", "red"), E.write, E.overnight - .05, A(() => wpos(anchors.TERM), -150, 0));
// beat 5: overnight mistake
O(tag("\u23E9 OVERNIGHT"), E.overnight, E.actjudg - .1, FX(220, 170));
O(`<div class="stamp">UNASKED EDIT</div>`, E.rewrites, E.actjudg - .15, FX(600, 540), { slam: 1, rot: -6 });
// beat 7-8: fix #1 sandbox
O(mk("ONE FOLDER ONLY", "green"), E.sofolder + .3, E.sandbox + .1, FX(540, 300));
O(`<div class="lab big"><small>THAT'S THE</small>SANDBOX</div>`, E.sandbox + .1, E.butshell - .05, A(() => anchors.SANDBOX.position.clone().add(V(0, .55, 0)), -20));
// beat 9-10: shell still there, wrong move
O(lab("STILL HAS A SHELL", "yel"), E.butshell, E.wrongmove - .05, A(() => anchors.TERM.position.clone().add(V(0, .18, 0)), -20));
O(`<div class="stamp">WRONG MOVE</div>`, E.wrongmove, E.deletes - .05, FX(540, 420), { slam: 1, rot: 7 });
O(mx("TABLE DELETED", "red"), E.deletes, E.shelldoesnt - .1, A(() => anchors.DB.position.clone().add(V(0, .2, 0)), -20));
// beat 12-13: fix #2 allowlist
O(mk("5 APPROVED ACTIONS ONLY", "green"), E.noraw, E.allowlist + .1, FX(540, 300));
O(`<div class="lab big"><small>THAT'S THE</small>ALLOWLIST</div>`, E.allowlist + .1, E.bigmistake - .1, A(() => anchors.ALLOW.position.clone().add(V(0, .5, 0)), -20));
// beat 14-15: big mistake, network
O(`<div class="stamp">BIG MISTAKE</div>`, E.bigmistake, E.leftconnected + 1.0, FX(540, 600), { slam: 1, rot: -7 });
O(lab("FULLY ONLINE", "red"), E.leftconnected, E.weektwo - .1, A(() => anchors.GLOBE.position.clone().add(V(0, .3, 0)), -20));
// beat 16-18: breach beat
O(tag("\u23E9 WEEK 2"), E.weektwo, E.opensemail - .05, FX(260, 230));
O(lab("UNKNOWN SENDER", "red"), E.opensemail, E.installsit + .5, FX(560, 460));
O(`<div class="chip">HIDDEN INSTRUCTION</div>`, E.hiddeninstr, E.cutnetwork - .2, FX(460, 560));
// beat 19-20: fix #3 firewall
O(mk("ONE SITE ONLY", "green"), E.cutnetwork + .3, E.firewall + .1, FX(540, 300));
O(`<div class="lab big"><small>THAT'S THE</small>FIREWALL</div>`, E.firewall + .1, E.nowfolder - .1, A(() => anchors.GATE.position.clone().add(V(0, .65, 0)), -20));
// beat 21: false finish
O(`<div class="r2" style="gap:14px"><div class="pill">SANDBOX \u2713</div><div class="pill">ALLOWLIST \u2713</div><div class="pill">FIREWALL \u2713</div></div>`, E.nowfolder + .2, E.until - .1, FX(540, 290));
O(lab("UNTIL\u2026", "yel"), E.everythingneed + .6, E.until + .1, FX(540, 400));
// beat 22-26: card / spending
O(mx("SAVED CARD ON FILE", "red"), E.until, E.realagents - .1, A(() => anchors.CARD.position.clone().add(V(0, .2, 0)), -20));
O(mx("BOUGHT GROCERIES", "red"), E.boughtgroceries, E.stat31 - .1, () => [700, 1540]);
O(`<div class="badge"><b>$31</b><span>NO CONFIRMATION</span></div>`, E.stat31, E.oneunapproved - .05, FX(540, 300));
O(lab("ACROSS EVERY TOOL = A PATTERN", "red wide"), E.oneunapproved, E.removecard - .1, FX(540, 420));
O(mk("TYPED APPROVAL NEEDED", "green"), E.typedapproval, E.spendinggate + .1, FX(540, 460));
O(`<div class="lab big"><small>THAT'S THE</small>SPENDING GATE</div>`, E.spendinggate + .1, E.stillrem - .1, A(() => anchors.SPEND.position.clone().add(V(0, .55, 0)), -20));
// beat 29-30: memory
O(lab("REMEMBERS EVERYTHING", "amber yel"), E.stillrem, E.wipemem - .1, A(() => anchors.ORB.position.clone().add(V(0, .22, 0)), -20));
O(mx("OLD PASSWORDS IN MEMORY", "red"), E.oldpasswords, E.wipemem - .1, FX(540, 620));
O(mk("MEMORY WIPED"), E.wipemem + .5, E.onecred - .1, A(() => anchors.ORB.position.clone().add(V(0, .22, 0)), -20));
// beat 31-32: credential leak
O(mx("CREDENTIAL LEAKED", "red"), E.onecred, E.permthesis - .1, A(() => anchors.CHAIN.position.clone().add(V(0, .3, 0)), -20));
// beat 33-35: fix #6 token vault
O(`<div class="keys"><div class="pill" data-t="${E.onetaskkey + .25}">1 TASK</div><div class="pill" data-t="${E.onetaskkey + .8}">1 KEY</div><div class="pill" data-t="${E.onetaskkey + 1.45}">1 EXPIRY</div></div>`, E.swaptoken + .8, E.tokenvault - .2, FX(540, 360));
O(`<div class="lab big"><small>THAT'S THE</small>TOKEN VAULT</div>`, E.tokenvault, E.bytheend - .25, FX(540, 360));
// ending
O(`<div class="card"><h4>BY THE END</h4><div class="row on">\u2713 1 folder</div><div class="row on">\u2713 5 approved actions</div><div class="row on">\u2713 1 site</div><div class="row on">\u2713 approval to spend</div><div class="row on">\u2713 no memory between jobs</div></div>`, E.bytheend, E.lesspower - .2, FX(540, 360));
O(`<div class="badge"><b id="taskcount">0</b><span>TASKS COMPLETED</span></div>`, E.lesspower + .3, E.thatsleast - .1, FX(650, 420), { upd: (d, t) => { const n = Math.floor(lerp(0, 47, sm(E.lesspower + .3, E.thatsleast - .3, t))); const el = d.querySelector("#taskcount"); if (el) el.textContent = n; } });

let T = 0;
function updateOverlays(t) {
  for (const it of OVS) {
    if (t < it.a - .01 || t > it.b + .25) { if (it.on) { it.d.style.opacity = 0; it.on = false; } continue; }
    const i = clamp((t - it.a) / .26), o = clamp((t - it.b) / .2);
    let s = it.o.slam ? lerp(2.3, 1, eIn(i)) : backOut(i); s *= 1 - o * .15;
    const op = Math.min(1, i * 4) * (1 - o); const [x, y] = it.pos();
    const rot = (it.o.rot || 0) + (it.o.wob ? Math.sin(t * 18) * 4 : 0);
    it.d.style.opacity = op; it.d.style.transform = `translate(${x}px,${y}px) translate(-50%,-50%) scale(${s}) rotate(${rot}deg)`; it.on = true;
    it.d.querySelectorAll("[data-t]").forEach(r => r.classList.toggle("on", t >= +r.dataset.t));
    if (it.o.upd) it.o.upd(it.d, t);
  }
}
return updateOverlays;
}
