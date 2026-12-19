/**
 * Queue – First In, First Out (FIFO).
 * Elements are kept in an object with moving head/tail indexes so that
 * dequeue is O(1) (Array.shift() would be O(n)).
 */
export class Queue {
  #items = {};
  #head = 0; // index of the front element
  #tail = 0; // index where the next element will be stored

  /** Adds an element to the end of the queue. */
  enqueue(value) {
    this.#items[this.#tail] = value;
    this.#tail++;
    return this;
  }

  /** Removes and returns the first element (undefined if empty). */
  dequeue() {
    if (this.isEmpty()) return undefined;
    const value = this.#items[this.#head];
    delete this.#items[this.#head];
    this.#head++;
    if (this.isEmpty()) this.clear(); // reset indexes to avoid unbounded growth
    return value;
  }

  /** Returns the first element without removing it (undefined if empty). */
  front() {
    return this.isEmpty() ? undefined : this.#items[this.#head];
  }

  /** Returns the last element without removing it (undefined if empty). */
  rear() {
    return this.isEmpty() ? undefined : this.#items[this.#tail - 1];
  }

  /** @returns {boolean} true when the queue has no elements. */
  isEmpty() {
    return this.#tail === this.#head;
  }

  /** @returns {number} number of elements. */
  size() {
    return this.#tail - this.#head;
  }

  /** Removes all elements. */
  clear() {
    this.#items = {};
    this.#head = 0;
    this.#tail = 0;
  }
}
