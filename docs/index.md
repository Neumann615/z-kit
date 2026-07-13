# z-kit

A lightweight utility library for JavaScript/TypeScript.

## Features

- **String Utilities**: Capitalize, camelize, kebabCase, truncate
- **Array Utilities**: Chunk, unique, flatten, shuffle
- **Object Utilities**: Pick, omit, deepClone, isEmpty

## Installation

```bash
npm install z-kit
```

## Usage

```typescript
import { capitalize, chunk, pick } from 'z-kit'

// String utilities
capitalize('hello') // 'Hello'
camelize('hello-world') // 'helloWorld'

// Array utilities
chunk([1, 2, 3, 4], 2) // [[1, 2], [3, 4]]
unique([1, 2, 2, 3]) // [1, 2, 3]

// Object utilities
pick({ name: 'John', age: 30 }, ['name']) // { name: 'John' }
omit({ name: 'John', age: 30 }, ['age']) // { name: 'John' }
```

## License

MIT
