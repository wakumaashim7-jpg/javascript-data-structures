import assert from 'node:assert/strict';
import { Stack, Queue, LinkedList } from '../src/index.js';

// ---------- Stack ----------
console.log('--- Stack ---');
const stack = new Stack();
console.log('isEmpty:', stack.isEmpty());
stack.push(1).push(2).push(3);
console.log('size:', stack.size());
console.log('peek:', stack.peek());
console.log('pop:', stack.pop());
console.log('size after pop:', stack.size());
assert.equal(stack.peek(), 2);
stack.clear();
assert.ok(stack.isEmpty());
assert.equal(stack.pop(), undefined);
console.log('after clear, isEmpty:', stack.isEmpty());

// ---------- Queue ----------
console.log('\n--- Queue ---');
const queue = new Queue();
queue.enqueue('a').enqueue('b').enqueue('c');
console.log('size:', queue.size());
console.log('front:', queue.front(), '| rear:', queue.rear());
console.log('dequeue:', queue.dequeue());
console.log('front now:', queue.front());
assert.equal(queue.size(), 2);
assert.equal(queue.rear(), 'c');
queue.clear();
assert.ok(queue.isEmpty());
assert.equal(queue.dequeue(), undefined);
console.log('after clear, isEmpty:', queue.isEmpty());

// ---------- Linked List ----------
console.log('\n--- LinkedList ---');
const list = new LinkedList();
list.append(10).append(20).append(30);
list.prepend(5);
list.insertAt(2, 15);
console.log('toArray:', list.toArray());            // [5, 10, 15, 20, 30]
console.log('find(20):', list.find(20));            // 3
console.log('find(99):', list.find(99));            // -1
console.log('get(2):', list.get(2));                // 15
console.log('remove(10):', list.remove(10));        // true
console.log('removeAt(0):', list.removeAt(0));      // 5
console.log('toArray:', list.toArray());            // [15, 20, 30]
console.log('size:', list.size());
assert.deepEqual(list.toArray(), [15, 20, 30]);
assert.throws(() => list.get(10), RangeError);
list.removeAt(2);                                   // remove tail
list.append(99);                                    // tail must still be valid
assert.deepEqual(list.toArray(), [15, 20, 99]);
list.clear();
assert.ok(list.isEmpty());
console.log('after clear, isEmpty:', list.isEmpty());

console.log('\nAll checks passed ✔');
