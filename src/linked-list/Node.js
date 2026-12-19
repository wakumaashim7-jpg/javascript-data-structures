/** A single node of a singly linked list. */
export class Node {
  constructor(value, next = null) {
    this.value = value;
    this.next = next;
  }
}
