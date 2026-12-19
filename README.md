# js-structures-kit

A small, dependency-free JavaScript library that implements three fundamental data structures — **Stack**, **Queue** and a singly **Linked List** — packaged as a reusable npm module.

## Features

- `Stack` (LIFO), `Queue` (FIFO) and `LinkedList` (singly linked) classes
- Separate `Node` class used internally by the linked list
- O(1) `push/pop/peek`, `enqueue/dequeue`, and `append/prepend`
- Encapsulated internal state (private `#fields`) – the internals cannot be corrupted from outside
- Zero dependencies, ES Modules, Node.js >= 14
- Chainable mutators (`push`, `enqueue`, `append`, `prepend`, `insertAt` return `this`)

## Installation

From npm (if published):

```bash
npm install js-structures-kit
```

From a local copy or from GitHub:

```bash
npm install /path/to/javascript-data-structures
# or
npm install github:<your-username>/javascript-data-structures
```

## Import

The package is an ES Module, so your project needs `"type": "module"` in its `package.json` (or use `.mjs` files):

```js
import { Stack, Queue, LinkedList } from 'js-structures-kit';
```

CommonJS projects can use dynamic import: `const { Stack } = await import('js-structures-kit');`

## Basic usage

```js
import { Stack, Queue, LinkedList } from 'js-structures-kit';

const stack = new Stack().push(1).push(2);
const queue = new Queue().enqueue('a').enqueue('b');
const list  = new LinkedList().append(1).append(2);
```

Run the full demonstration with `npm run example`.

### Stack

```js
const stack = new Stack();
stack.push(1);
stack.push(2);
stack.peek();   // 2
stack.pop();    // 2
stack.size();   // 1
stack.isEmpty();// false
stack.clear();
```

### Queue

```js
const queue = new Queue();
queue.enqueue('a');
queue.enqueue('b');
queue.front();   // 'a'
queue.rear();    // 'b'
queue.dequeue(); // 'a'
queue.size();    // 1
queue.clear();
```

### Linked List

```js
const list = new LinkedList();
list.append(10).append(30);
list.prepend(5);
list.insertAt(2, 20);
list.toArray();   // [5, 10, 20, 30]
list.find(20);    // 2  (index, or -1)
list.get(1);      // 10
list.remove(10);  // true
list.removeAt(0); // 5
list.size();      // 2
list.clear();
```

## API reference

### Stack

| Method | Description |
|---|---|
| `push(value)` | Adds an element to the top. |
| `pop()` | Removes and returns the top element (`undefined` if empty). |
| `peek()` | Returns the top element without removing it. |
| `isEmpty()` | `true` if the stack has no elements. |
| `size()` | Number of elements. |
| `clear()` | Removes all elements. |

### Queue

| Method | Description |
|---|---|
| `enqueue(value)` | Adds an element to the end. |
| `dequeue()` | Removes and returns the first element (`undefined` if empty). |
| `front()` | Returns the first element without removing it. |
| `rear()` | Returns the last element. |
| `isEmpty()` | `true` if the queue has no elements. |
| `size()` | Number of elements. |
| `clear()` | Removes all elements. |

### LinkedList

| Method | Description |
|---|---|
| `append(value)` | Adds an element to the end. |
| `prepend(value)` | Adds an element to the beginning. |
| `insertAt(index, value)` | Inserts at `index` (0..size). Throws `RangeError` if invalid. |
| `remove(value)` | Removes the first matching element; returns `true`/`false`. |
| `removeAt(index)` | Removes and returns the element at `index`. Throws `RangeError` if invalid. |
| `find(value)` | Returns the index of the first match, or `-1`. |
| `get(index)` | Returns the element at `index`. Throws `RangeError` if invalid. |
| `size()` | Number of nodes. |
| `isEmpty()` | `true` if the list has no nodes. |
| `clear()` | Removes all nodes. |
| `toArray()` | Returns the values as a JavaScript array. |

Values are compared with strict equality (`===`).

## Project structure

See [docs/architecture.md](docs/architecture.md).

## License

MIT – see [LICENSE](LICENSE).
