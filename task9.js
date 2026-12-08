function matrixToArray(matrix) {
    return matrix.reduce(function(result, row) {
        return result.concat(row);
    }, []);
}

var arr = [[1, 2], [3, 4, 5], [6, 7, 8], [9]];
var arr = matrixToArray(arr);

console.log(arr); // [1, 2, 3, 4, 5, 6, 7, 8, 9]
