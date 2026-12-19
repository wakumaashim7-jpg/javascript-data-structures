# Architecture

## Overview

`js-structures-kit` is a modular ES-Module library. Every data structure lives in its own class and file, and a single entry point (`src/index.js`) re-exports them. Consumers never import from deep paths.

```
javascript-data-structures/
├── src/
│   ├── stack/Stack.js              # Stack class
│   ├── queue/Queue.js              # Queue class
│   ├── linked-list/Node.js         # Node class (one list element)
│   ├── linked-list/LinkedList.js   # LinkedList class
│   └── index.js                    # public API (central entry point)
├── examples/usage.js               # runnable demonstration + assertions
├── docs/architecture.md            # this file
├── .gitignore  package.json  README.md  LICENSE
```

## Responsibility of each file

| Path | Responsibility |
|---|---|
| `src/stack/Stack.js` | LIFO behaviour. Owns a private array. |
| `src/queue/Queue.js` | FIFO behaviour. Owns a private object + head/tail indexes. |
| `src/linked-list/Node.js` | Plain data holder: `value` and `next`. |
| `src/linked-list/LinkedList.js` | Singly linked list built from `Node`s. |
| `src/index.js` | Re-exports `Stack`, `Queue`, `LinkedList`. |
| `examples/usage.js` | Shows and verifies every operation (`npm run example`). |
| `package.json` | Name, version, `"type": "module"`, `main`/`exports` → `src/index.js`, `files` whitelist, scripts. |

## How each structure is implemented

**Stack** – a private array where the end of the array is the top. `push`, `pop`, `peek` are O(1).

**Queue** – a private object keyed by integer position, with `#head` (front index) and `#tail` (next free index). `dequeue` simply advances `#head`, so it is O(1). Using `Array.shift()` would be O(n) because all elements are re-indexed. When the queue becomes empty the indexes reset to 0.

**LinkedList** – `Node` objects hold `value` and `next`. The list tracks `#head`, `#tail` and `#size`. Keeping `#tail` makes `append` O(1); `prepend` is O(1); `get`, `find`, `insertAt`, `remove`, `removeAt` are O(n). Three private helpers (`#assertIndex`, `#nodeAt`, `#unlink`) hold logic shared by several public methods, which avoids duplication.

## The central `index.js`

It is the only module consumers should import. It gives one stable public surface and lets internals be reorganised without breaking users. `package.json` points to it via `main` and `exports`.

## Public interface

```js
import { Stack, Queue, LinkedList } from 'js-structures-kit';
```

`exports` in `package.json` restricts access to the entry point; `Node` is intentionally internal.

## Design decisions

1. **ES Modules** – the modern standard and matches the `import { ... } from` syntax required by the assignment.
2. **Private `#fields`** – state can only change through the public methods (real encapsulation, not a naming convention).
3. **Empty-container behaviour** – `pop`, `peek`, `dequeue`, `front`, `rear` return `undefined` when empty (like `Array`); invalid *indexes* in the linked list throw `RangeError`, because that is a programmer error.
4. **Chainable mutators** – `push`, `enqueue`, `append`, `prepend`, `insertAt` return `this`.
5. **Strict equality** for `find` and `remove`.
6. **No dependencies and no test framework**, as the assignment allows; `examples/usage.js` doubles as a smoke test using Node's built-in `assert`, and is wired to `npm test`.
7. **`files` whitelist** – only source, docs, examples, README and LICENSE are published.
