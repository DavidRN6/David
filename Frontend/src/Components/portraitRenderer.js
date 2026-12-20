import { LinearFilter, Mesh, MeshBasicMaterial, OrthographicCamera, PlaneGeometry,
  Scene, CanvasTexture, SRGBColorSpace, WebGLRenderer } from "three";
import { width, height, makeVertex, poseVertex } from "./portraitRig.js";

export function createRenderer(canvas, textureCanvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setSize(width, height + 64, false);
  const scene = new Scene();
  const camera = new OrthographicCamera(-412, 412, 349, -683, .1, 1000);
  camera.position.z = 500;
  const texture = new CanvasTexture(textureCanvas);
  texture.colorSpace = SRGBColorSpace;
  texture.generateMipmaps = false;
  texture.minFilter = LinearFilter;
  const material = new MeshBasicMaterial({ map: texture, transparent: true });
  const geometry = new PlaneGeometry(width, height, 72, 84);
  const positions = geometry.attributes.position;
  const vertices = Array.from({ length: positions.count }, (_, i) =>
    makeVertex(positions.getX(i) + width / 2, height / 2 - positions.getY(i)));
  const mesh = new Mesh(geometry, material);
  mesh.frustumCulled = false;
  scene.add(mesh);
  return {
    draw(head, torso, eyesChanged) {
      if (eyesChanged) texture.needsUpdate = true;
      vertices.forEach((vertex, i) => {
        const [x, y, z] = poseVertex(vertex, head, torso);
        positions.setXYZ(i, x, -y, z);
      });
      positions.needsUpdate = true;
      renderer.render(scene, camera);
    },
    dispose() {
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
    },
  };
}
