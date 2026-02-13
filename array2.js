function getEvenNumbers(arr) {
    const evenNumberArr = [];
     for (var index = 0; index < arr.length; index++) {
        if (arr[index] % 2 === 0) {
            evenNumberArr.push(arr[index]);
        }

    }

    return evenNumberArr;
}
const data = [1, 2, 3, 4, 5, 6];
console.log(getEvenNumbers(data));
