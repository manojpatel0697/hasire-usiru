/** A Map that forgets its oldest entry once full, so memory cannot grow without limit. */
export class BoundedMap<K, V> extends Map<K, V> {
  #max: number;

  constructor(max: number) {
    super();
    this.#max = max;
  }

  override set(key: K, value: V): this {
    this.delete(key); // re-adding moves the key to the newest position
    super.set(key, value);
    if (this.size > this.#max) this.delete(this.keys().next().value!);
    return this;
  }
}
