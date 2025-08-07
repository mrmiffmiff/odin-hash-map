import LinkedList from "./LinkedList";

export default class HashMap {
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.8;
        this.buckets = new Array(16);
        this.length = 0;
    }

    hash(key) {
        let hashCode = 0;

        const primeNumber = 31;
        for (let i = 0; i < key.length; i++) {
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
            hashCode = hashCode % this.capacity;
        }

        return hashCode;
    }

    set(key, value) {
        let index = hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) {
            this.buckets[index] = new LinkedList();
        }

        if (this.buckets[index].containsKey(key)) {
            this.buckets[index].getNodeForKey(key).value = value;
        }
        else {
            this.buckets[index].append(key, value);
            this.length++;
        }

        // TODO: Check if growth is necessary
    }

    get(key) {
        let index = hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= buckets.length) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) return null;
        return this.buckets[index].findKey(key);
    }

}