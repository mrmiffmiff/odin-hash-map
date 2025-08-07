import LinkedList from "./LinkedList.js";

export default class HashMap {
    constructor() {
        this.capacity = 16;
        this.loadFactor = 0.75;
        this.buckets = new Array(16).fill(null);
        this.size = 0;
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

    grow() {
        this.size = 0;
        let restored = this.entries();
        this.capacity = this.capacity * 2;
        this.buckets = new Array(this.capacity).fill(null);
        for (let entry of restored) {
            this.set(entry[0], entry[1]);
        }
    }

    set(key, value) {
        let index = this.hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= this.buckets.size) {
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
            this.size++;
        }

        if (this.size > (this.capacity * this.loadFactor)) this.grow();
    }

    get(key) {
        let index = this.hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= this.buckets.size) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) return null;
        return this.buckets[index].findValueForKey(key);
    }

    has(key) {
        let index = this.hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= this.buckets.size) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) return false;
        return this.buckets[index].containsKey(key);
    }

    remove(key) {
        let index = this.hash(key);

        // There's no reason this should happen in this scenario, but just in case...
        if (index < 0 || index >= this.buckets.size) {
            throw new Error("Trying to access index out of bounds");
        }

        if (!this.buckets[index]) return false;
        let possibleListIndex = this.buckets[index].findIndexForKey(key);
        if (possibleListIndex === null) return false;
        this.buckets[index].removeAt(possibleListIndex);
        this.size--;
        return true;
    }

    length() {
        return this.size;
    }

    clear() {
        this.buckets = new Array(16).fill(null);
        this.size = 0;
        this.capacity = 16;
    }

    keys() {
        let ret = [];

        for (let list of this.buckets) {
            if (list) {
                ret = [...ret, ...list.keysArray()];
            }
        }

        return ret;
    }

    values() {
        let ret = [];

        for (let list of this.buckets) {
            if (list) {
                ret = [...ret, ...list.valuesArray()];
            }
        }

        return ret;
    }

    entries() {
        let ret = [];

        for (let list of this.buckets) {
            if (list) {
                ret = [...ret, ...list.entriesArray()];
            }
        }

        return ret;
    }

}