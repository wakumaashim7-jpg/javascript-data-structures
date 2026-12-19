import { Node } from './Node.js';

/**
 * Singly linked list.
 * Keeps a reference to both head and tail so append is O(1).
 * Indexes are zero-based; invalid indexes throw a RangeError.
 */
export class LinkedList {
  #head = null;
  #tail = null;
  #size = 0;

  /** Adds an element to the end. */
  append(value) {
    const node = new Node(value);
    if (this.#tail) {
      this.#tail.next = node;
    } else {
      this.#head = node;
    }
    this.#tail = node;
    this.#size++;
    return this;
  }

  /** Adds an element to the beginning. */
  prepend(value) {
    const node = new Node(value, this.#head);
    this.#head = node;
    if (!this.#tail) this.#tail = node;
    this.#size++;
    return this;
  }

  /** Inserts an element at index (0..size). */
  insertAt(index, value) {
    this.#assertIndex(index, this.#size); // inserting at size == append
    if (index === 0) return this.prepend(value);
    if (index === this.#size) return this.append(value);
    const previous = this.#nodeAt(index - 1);
    previous.next = new Node(value, previous.next);
    this.#size++;
    return this;
  }

  /** Removes the first node whose value matches. @returns {boolean} true if removed. */
  remove(value) {
    let previous = null;
    let current = this.#head;
    while (current) {
      if (current.value === value) {
        this.#unlink(previous, current);
        return true;
      }
      previous = current;
      current = current.next;
    }
    return false;
  }

  /** Removes the element at index and returns its value. */
  removeAt(index) {
    this.#assertIndex(index, this.#size - 1);
    const previous = index === 0 ? null : this.#nodeAt(index - 1);
    const current = previous ? previous.next : this.#head;
    this.#unlink(previous, current);
    return current.value;
  }

  /** Returns the index of the first matching value, or -1. */
  find(value) {
    let current = this.#head;
    for (let i = 0; current; i++, current = current.next) {
      if (current.value === value) return i;
    }
    return -1;
  }

  /** Returns the value at index. */
  get(index) {
    this.#assertIndex(index, this.#size - 1);
    return this.#nodeAt(index).value;
  }

  /** @returns {number} number of nodes. */
  size() {
    return this.#size;
  }

  /** @returns {boolean} true when the list has no nodes. */
  isEmpty() {
    return this.#size === 0;
  }

  /** Removes all nodes. */
  clear() {
    this.#head = null;
    this.#tail = null;
    this.#size = 0;
  }

  /** Returns the values as a JavaScript array. */
  toArray() {
    const result = [];
    for (let current = this.#head; current; current = current.next) {
      result.push(current.value);
    }
    return result;
  }

  // ---- private helpers (shared logic, no duplication) ----

  #assertIndex(index, max) {
    if (!Number.isInteger(index) || index < 0 || index > max) {
      throw new RangeError(`Index ${index} is out of range`);
    }
  }

  #nodeAt(index) {
    let current = this.#head;
    for (let i = 0; i < index; i++) current = current.next;
    return current;
  }

  #unlink(previous, current) {
    if (previous) previous.next = current.next;
    else this.#head = current.next;
    if (current === this.#tail) this.#tail = previous;
    this.#size--;
  }
}
