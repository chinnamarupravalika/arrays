function filterNegatives(arr) {
    return arr.filter(num => num >= 0);
}

const data = [-1, 2, -3, 4, 0];
console.log(filterNegatives(data));