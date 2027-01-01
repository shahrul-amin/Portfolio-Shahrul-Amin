/** The building parts of the 3D street: shared materials in the site colours, and simple shapes made from them. */
import {
  BoxGeometry, CylinderGeometry, ExtrudeGeometry, Group, Mesh, MeshLambertMaterial, Shape, SphereGeometry,
} from "three";
import { PALETTE } from "../../three/palette.js";

export default class ModelKit {
  #materials = Object.fromEntries(
    Object.entries(PALETTE).map(([name, color]) => [name, new MeshLambertMaterial({ color })]),
  );

  material(name) {
    return this.#materials[name];
  }

  group(...parts) {
    return new Group().add(...parts);
  }

  box(color, [width, height, depth], [x, y, z]) {
    return this.#mesh(new BoxGeometry(width, height, depth), color, x, y + height / 2, z);
  }

  ball(color, radius, [x, y, z]) {
    return this.#mesh(new SphereGeometry(radius, 20, 14), color, x, y, z);
  }

  cone(color, [top, bottom, height], [x, y, z]) {
    return this.#mesh(new CylinderGeometry(top, bottom, height, 20), color, x, y + height / 2, z);
  }

  wheel(radius, [x, z]) {
    const tyre = this.#mesh(new CylinderGeometry(radius, radius, 0.16, 20).rotateX(Math.PI / 2), "ink", 0, 0, 0);
    const hub = this.#mesh(new CylinderGeometry(radius * 0.45, radius * 0.45, 0.18, 14).rotateX(Math.PI / 2), "paper", 0, 0, 0);
    const wheel = this.group(tyre, hub);
    wheel.position.set(x, radius, z);
    return wheel;
  }

  profile(color, points, depth, z = 0) {
    const geometry = new ExtrudeGeometry(this.#shape(points), { depth, bevelEnabled: false }).translate(0, 0, -depth / 2);
    return this.#mesh(geometry, color, 0, 0, z);
  }

  #shape(points) {
    const shape = new Shape();
    points.forEach(([x, y], index) => (index ? shape.lineTo(x, y) : shape.moveTo(x, y)));
    return shape;
  }

  #mesh(geometry, color, x, y, z) {
    const mesh = new Mesh(geometry, this.#materials[color]);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    return mesh;
  }
}
