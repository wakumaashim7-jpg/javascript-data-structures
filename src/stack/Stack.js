/**
 * Stack – Last In, First Out (LIFO).
 * Internal storage is a private array; the top of the stack is the array's end,
 * so push/pop/peek are all O(1).
 */
export class Stack {
  #items = [];

  /** Adds an element to the top of the stack. */
  push(value) {
    this.#items.push(value);
    return this;
  }

  /** Removes and returns the top element (undefined if empty). */
  pop() {
    return this.#items.pop();
  }

  /** Returns the top element without removing it (undefined if empty). */
  peek() {
    return this.#items[this.#items.length - 1];
  }

  /** @returns {boolean} true when the stack has no elements. */
  isEmpty() {
    return this.#items.length === 0;
  }

  /** @returns {number} number of elements. */
  size() {
    return this.#items.length;
  }

  /** Removes all elements. */
  clear() {
    this.#items = [];
  }
}
