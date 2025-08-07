import HashMap from "./HashMap.js";

const test = new HashMap();

test.set('apple', 'red');
test.set('banana', 'yellow');
test.set('carrot', 'orange');
test.set('dog', 'brown');
test.set('elephant', 'gray');
test.set('frog', 'green');
test.set('grape', 'purple');
test.set('hat', 'black');
test.set('ice cream', 'white');
test.set('jacket', 'blue');
test.set('kite', 'pink');
test.set('lion', 'golden');

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());

test.set('lion', 'reddish golden');
test.set('kite', 'special');
test.set('kite', 'runner');
test.set('hat', 3);

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());
console.log(test.buckets);

test.set('moon', 'silver');

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());
console.log(test.buckets);

test.set('jacket', 'warm');
test.set('frog', 'slimy');

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());

console.log(test.get('jacket'));
console.log(test.get('notHere'));
console.log(test.has('jacket'));
console.log(test.has('notHere'));
console.log(test.keys());
console.log(test.values());

console.log(test.remove('notHere'));
console.log(test.remove('elephant'));
console.log(test.remove('ice cream'));

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());

test.clear();

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());

test.set('happy', 'sad');

console.log(test.entries());
console.log(test.capacity);
console.log(test.length());