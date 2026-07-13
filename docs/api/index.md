# API Reference

## String Utilities

### capitalize(str)

Capitalizes the first letter of a string.

**Parameters:**
- `str` (string): The input string

**Returns:** (string) The capitalized string

```typescript
capitalize('hello') // 'Hello'
capitalize('') // ''
```

### camelize(str)

Converts a kebab-case string to camelCase.

**Parameters:**
- `str` (string): The input string

**Returns:** (string) The camelCase string

```typescript
camelize('hello-world') // 'helloWorld'
camelize('my-component') // 'myComponent'
```

### kebabCase(str)

Converts a camelCase string to kebab-case.

**Parameters:**
- `str` (string): The input string

**Returns:** (string) The kebab-case string

```typescript
kebabCase('helloWorld') // 'hello-world'
kebabCase('myComponent') // 'my-component'
```

### truncate(str, length, suffix?)

Truncates a string to the specified length.

**Parameters:**
- `str` (string): The input string
- `length` (number): The maximum length
- `suffix` (string): The suffix to append (default: '...')

**Returns:** (string) The truncated string

```typescript
truncate('Hello World', 5) // 'Hello...'
truncate('Hello', 10) // 'Hello'
```

## Array Utilities

### chunk(array, size)

Splits an array into chunks of the specified size.

**Parameters:**
- `array` (T[]): The input array
- `size` (number): The chunk size

**Returns:** (T[][]) The array of chunks

```typescript
chunk([1, 2, 3, 4], 2) // [[1, 2], [3, 4]]
chunk([1, 2, 3], 2) // [[1, 2], [3]]
```

### unique(array)

Removes duplicate values from an array.

**Parameters:**
- `array` (T[]): The input array

**Returns:** (T[]) The array with unique values

```typescript
unique([1, 2, 2, 3]) // [1, 2, 3]
unique(['a', 'b', 'a']) // ['a', 'b']
```

### flatten(array)

Flattens a nested array.

**Parameters:**
- `array` (T[][]): The nested array

**Returns:** (T[]) The flattened array

```typescript
flatten([[1, 2], [3, 4]]) // [1, 2, 3, 4]
```

### shuffle(array)

Shuffles the elements of an array.

**Parameters:**
- `array` (T[]): The input array

**Returns:** (T[]) The shuffled array

```typescript
shuffle([1, 2, 3, 4]) // [2, 4, 1, 3] (random)
```

## Object Utilities

### pick(obj, keys)

Creates an object with only the specified keys.

**Parameters:**
- `obj` (T): The input object
- `keys` (K[]): The keys to pick

**Returns:** (Pick<T, K>) The new object

```typescript
pick({ name: 'John', age: 30 }, ['name']) // { name: 'John' }
```

### omit(obj, keys)

Creates an object without the specified keys.

**Parameters:**
- `obj` (T): The input object
- `keys` (K[]): The keys to omit

**Returns:** (Omit<T, K>) The new object

```typescript
omit({ name: 'John', age: 30 }, ['age']) // { name: 'John' }
```

### deepClone(obj)

Creates a deep clone of an object.

**Parameters:**
- `obj` (T): The input object

**Returns:** (T) The cloned object

```typescript
const obj = { a: 1, b: { c: 2 } }
const clone = deepClone(obj)
clone.b.c = 3 // obj.b.c remains 2
```

### isEmpty(obj)

Checks if an object is empty.

**Parameters:**
- `obj` (object): The input object

**Returns:** (boolean) True if empty, false otherwise

```typescript
isEmpty({}) // true
isEmpty({ a: 1 }) // false
```
