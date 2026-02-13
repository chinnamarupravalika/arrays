function getNumberOfZeros(arr) {
     var count = 0;
    for (var index = 0; index < arr.length; index++) {
        if (arr[index] === 0) {
            count++;
        }
    }
    return count;
}

const data = [10, 34, 56, 78, 11, 9, 0, 30, 0, 5, 0];
console.log(getNumberOfZeros(data));