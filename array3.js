function getElementsAtEvenIndex(arr) {
    const numberArr = [];
    for (var index = 0; index < arr.length; index++) {
        if (index % 2 === 0) {
            numberArr.push(arr[index]);

        }
    }
    return numberArr;

}
const data = [10, 20, 30, 40, 50, 60];
console.log(getElementsAtEvenIndex(data));