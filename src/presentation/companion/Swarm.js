/** The blocks of the travelling object. They fly from one form to the next, and some of them trail behind when the object moves. */
import { BoxGeometry, Color, InstancedMesh, Matrix4, MeshLambertMaterial, Quaternion, Vector3 } from "three";
import Follower from "../three/Follower.js";
import { PALETTE } from "../three/palette.js";

export default class Swarm {
  static #PACE = { slowest: 5, range: 6 };
  static #BURST = 3.4;
  static #TUMBLE = 7;
  static #COLORS = Object.fromEntries(Object.entries(PALETTE).map(([name, color]) => [name, new Color(color)]));

  #blocks;
  #matrix = new Matrix4();
  #place = new Vector3();
  #turn = new Quaternion();
  #scale = new Vector3();

  constructor(count) {
    this.mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), new MeshLambertMaterial(), count);
    this.mesh.frustumCulled = false;
    this.#blocks = Array.from({ length: count }, () => this.#createBlock());
    this.#blocks.forEach(({ color }, index) => this.mesh.setColorAt(index, color));
  }

  take({ blocks, cell }) {
    this.#blocks.forEach((block, index) => {
      const source = blocks[index % blocks.length];
      block.goal.fromArray(source.place);
      block.goalSize = index < blocks.length ? cell : 0;
      block.goalColor = Swarm.#COLORS[source.color];
      block.follower.velocity.addScaledVector(block.axis, Swarm.#BURST * block.luck);
    });
  }

  jump() {
    this.#blocks.forEach((block) => {
      block.follower.jump(block.goal);
      block.size = block.goalSize;
    });
  }

  update(seconds, { center, tail, rotation, size, presence }) {
    this.#blocks.forEach((block, index) => {
      const { follower, goal, pace, luck, color } = block;
      const share = 1 - Math.exp(-pace * seconds);
      follower.update(goal, pace, seconds);
      block.size += (block.goalSize - block.size) * share;
      color.lerp(block.goalColor, share);

      const lag = luck ** 4;
      const tumble = Math.min(3, follower.position.distanceTo(goal) * Swarm.#TUMBLE);
      this.#place.copy(follower.position).multiplyScalar(size).applyQuaternion(rotation);
      this.#place.add(center).addScaledVector(tail, lag);
      this.#turn.setFromAxisAngle(block.axis, tumble).premultiply(rotation);
      this.#matrix.compose(this.#place, this.#turn, this.#scale.setScalar(Math.max(block.size * size * presence, 1e-4)));
      this.mesh.setMatrixAt(index, this.#matrix);
      this.mesh.setColorAt(index, color);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
    this.mesh.instanceColor.needsUpdate = true;
  }

  #createBlock() {
    return {
      follower: new Follower(),
      goal: new Vector3(),
      axis: new Vector3().randomDirection(),
      pace: Swarm.#PACE.slowest + Math.random() * Swarm.#PACE.range,
      luck: Math.random(),
      size: 0,
      goalSize: 0,
      color: new Color(PALETTE.ink),
      goalColor: Swarm.#COLORS.ink,
    };
  }
}
