function areAllPositive(arr) {
    return arr.every(num => num > 0);
}

console.log(areAllPositive([1, 2, 3]));  
console.log(areAllPositive([1, -2, 3]));