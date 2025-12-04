const arr = [1,2,3,4,6,56,657,85,3,423,21423];
let count = 0;

function selectionSort(arr) {
    for (let i = 0; i < arr.length; i++) {
        let indexMin = i;
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[j] < arr[indexMin]) {
                indexMin = j;
            }
            count++;
        }
        let tmp = arr[i];
        arr[i] = arr[indexMin];
        arr[indexMin] = tmp;
    }
    return arr;
}

console.log(selectionSort(arr));
console.log(count);
