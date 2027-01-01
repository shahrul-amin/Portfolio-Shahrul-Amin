/** A point that follows a goal and settles on it without overshooting. A higher pace follows more closely. */
import { Vector3 } from "three";

export default class Follower {
  static #offset = new Vector3();
  static #push = new Vector3();

  position = new Vector3();
  velocity = new Vector3();

  update(goal, pace, seconds) {
    const offset = Follower.#offset.copy(this.position).sub(goal);
    const push = Follower.#push.copy(this.velocity).addScaledVector(offset, pace).multiplyScalar(seconds);
    const decay = Math.exp(-pace * seconds);
    this.velocity.addScaledVector(push, -pace).multiplyScalar(decay);
    this.position.copy(goal).addScaledVector(offset.add(push), decay);
  }

  jump(goal) {
    this.position.copy(goal);
    this.velocity.set(0, 0, 0);
  }
}
