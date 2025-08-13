// Example of closure
export function createCounter() {
    let count = 0;
    return function() {
        count++;
        return count;
    };
}

// Example of currying
export const multiply = a => b => a * b;
