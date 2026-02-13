function mergeAndSort(arr1, arr2) {
    return [...arr1, ...arr2].sort((a, b) => a - b);
}

console.log(mergeAndSort([3, 5, 1], [4, 2, 6]));