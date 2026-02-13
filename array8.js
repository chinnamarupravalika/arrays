function removeDuplicates(arr) {
    return [...new Set(arr)];
}

const data = [10, 20, 30, 10, 20, 40];
console.log(removeDuplicates(data)); 