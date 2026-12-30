// Blue and green globe. Origin: bottom of the sphere. Named parts: "sphere", "data"
// (scrolling digits; redraw its map with a number to animate).
import { forwardRef, useMemo } from "react";
import { P } from "../core/palette.js";
import { shine } from "../core/materials.js";
import { Ball } from "../core/shapes.jsx";
import { ctex } from "../core/util.js";
import { live } from "../core/live.js";

const LAND = [
  [[-168,66],[-140,70],[-95,72],[-80,63],[-55,52],[-66,44],[-76,35],[-81,25],[-97,26],[-97,18],[-87,15],[-83,8],[-105,20],[-117,32],[-125,42],[-132,55],[-152,59],[-165,55]],
  [[-55,60],[-42,60],[-20,70],[-25,82],[-55,82],[-72,77]],
  [[-78,8],[-60,10],[-35,-6],[-39,-18],[-48,-27],[-58,-38],[-67,-55],[-74,-50],[-71,-18],[-81,-5]],
  [[-17,15],[-10,30],[-6,36],[10,37],[32,31],[43,11],[51,11],[40,-5],[40,-16],[32,-29],[18,-35],[12,-18],[9,4],[-8,4]],
  [[-9,37],[-9,44],[-2,49],[-6,58],[5,62],[25,71],[60,69],[105,77],[140,72],[180,68],[180,65],[160,60],[142,54],[135,43],[122,39],[122,30],[108,20],[109,11],[100,3],[97,16],[88,22],[80,8],[72,20],[66,25],[57,26],[60,22],[52,13],[43,13],[35,28],[35,36],[27,37],[22,37],[13,45],[3,43],[-2,36]],
  [[130,31],[141,36],[142,45],[140,41],[132,34]],
  [[96,5],[106,-6],[120,-9],[141,-3],[150,-10],[131,-1],[118,6],[105,1]],
  [[114,-22],[130,-12],[142,-11],[153,-27],[146,-39],[132,-32],[115,-34]],
  [[44,-25],[47,-25],[50,-15],[49,-12],[44,-17]]];

export default forwardRef(function Globe({ spin = 0, ...props }, ref) {
  const { skin, data } = useMemo(() => {
    const map = ctex(1024, 512, (g, w, h) => {
      g.fillStyle = P.ocean; g.fillRect(0, 0, w, h);
      g.strokeStyle = "rgba(255,255,255,.28)"; g.lineWidth = 2;
      for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(i * w / 12, 0); g.lineTo(i * w / 12, h); g.stroke(); }
      for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(0, i * h / 6); g.lineTo(w, i * h / 6); g.stroke(); }
      g.fillStyle = P.land;
      LAND.forEach(poly => { g.beginPath(); poly.forEach(([lon, lat], i) => { const x = (lon + 180) / 360 * w, y = (90 - lat) / 180 * h; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fill(); });
    });
    return { skin: shine(0xffffff, { map }, .22), data: live("globeData", {}, { transparent: true, opacity: .7 }) };
  }, []);
  return (
    <group ref={ref} {...props}>
      <group name="spin" position-y={.16} rotation-y={spin}>
        <Ball name="sphere" a={[.16, 64, 40]} mat={skin} />
        <Ball name="data" a={[.165, 20, 14]} mat={data} ol={false} />
      </group>
    </group>
  );
});
