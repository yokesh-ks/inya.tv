// Shared prop kit: toon-shaded CC0 models for a build-up scene.
// props.py inlines this file into the scene's module script. It needs THREE, GLTFLoader and MODELS in scope.
function createProps({ gradientMap, parent }) {
  const loader = new GLTFLoader(), cache = {};
  const parse = name => cache[name] || (cache[name] = new Promise((ok, fail) => {
    if (!MODELS[name]) fail(new Error("prop not in kit: " + name));
    else loader.parse(MODELS[name], "", g => ok(g.scene), fail);
  }));
  // Returns a group whose origin is the centre of the prop's base, so pop-in scaling grows from the floor.
  // height: wanted height in scene units (default: the model's own size). tint: multiplies the texture colour.
  return async function prop(name, { x = 0, y = 0, z = 0, ry = 0, height, tint = 0xffffff, to = parent } = {}) {
    const model = (await parse(name)).clone(true);
    model.traverse(o => {
      if (!o.isMesh) return;
      o.material = new THREE.MeshToonMaterial({ map: o.material.map, color: tint, gradientMap });
      o.castShadow = o.receiveShadow = true;
      o.userData.ol = true; // the engine's addOutlines() picks these up
    });
    model.rotation.y = ry;
    let box = new THREE.Box3().setFromObject(model);
    if (height) model.scale.setScalar(height / (box.max.y - box.min.y));
    box = new THREE.Box3().setFromObject(model);
    const centre = box.getCenter(new THREE.Vector3());
    model.position.set(-centre.x, -box.min.y, -centre.z);
    const group = new THREE.Group();
    group.userData.size = box.getSize(new THREE.Vector3());
    group.position.set(x, y, z);
    group.add(model);
    to.add(group);
    return group;
  };
}
