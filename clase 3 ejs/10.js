var divide = function (num1, num2) {
    try {
        if (num2 === 0) {
            throw new Error();
        }
        console.log('DOUUUUUUUUU');
        return num1 / num2;
    }
    catch (err) {
        console.log('No se puede dividir por cero');
    }
};
divide(1, 0);
