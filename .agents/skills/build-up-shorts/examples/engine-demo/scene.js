// Only what belongs to this video: the set, the props, the shots and the overlays.
stage("day");
const prop = createProps({ gradientMap: GM, parent: scene });
const desk = await prop("table_medium_long"), top = desk.userData.size.y, D2 = desk.userData.size;
const lamp = await prop("lamp_table", { x: -D2.x * .3, y: top, z: -D2.z * .1 });
const books = await prop("book_set", { x: D2.x * .24, y: top, z: -D2.z * .1, ry: -.25 });
const chair = await prop("chair_A", { x: .25, z: D2.z * .5 + .35, ry: PI + .3 });
const room = new THREE.Group(); scene.add(room); room.add(desk, lamp, books, chair);

// shots are measured now, while every prop is still at full size
cam(0, shot("wide", room));
pushIn(E.lamp - .3, lamp);
cam(E.books - .3, shot("closeup", books));
pullOut(E.chair - .3, room);

O(mk("ONE DESK", "green"), E.start, E.lamp - .4, FX(540, 360));
O(lab("LIGHT", "yel"), E.lamp, E.books - .3, above(lamp));
O(mx("TOO MANY BOOKS", "red"), E.books, E.chair - .3, above(books));
O(ask("Which would you add?", "A plant", "A clock"), E.chair + .4, D.end, FX(540, 420));
flash(E.books);

run(t => {
  pop(lamp, t, E.lamp);
  pop(books, t, E.books);
  pop(chair, t, E.chair);
});
