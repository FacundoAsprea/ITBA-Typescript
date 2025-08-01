var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Figura = /** @class */ (function () {
    function Figura(ancho, largo) {
        this.ancho = ancho;
        this.largo = largo;
    }
    return Figura;
}());
var Circulo = /** @class */ (function (_super) {
    __extends(Circulo, _super);
    function Circulo(ancho, largo) {
        var _this = _super.call(this, ancho, largo) || this;
        _this.getArea = function () {
            return _this.ancho / 2 * Math.PI;
        };
        return _this;
    }
    return Circulo;
}(Figura));
var Triangulo = /** @class */ (function (_super) {
    __extends(Triangulo, _super);
    function Triangulo(ancho, largo) {
        var _this = _super.call(this, ancho, largo) || this;
        _this.getArea = function () {
            return (_this.largo * _this.ancho) / 2;
        };
        return _this;
    }
    return Triangulo;
}(Figura));
var Cuadrado = /** @class */ (function (_super) {
    __extends(Cuadrado, _super);
    function Cuadrado(ancho, largo) {
        var _this = _super.call(this, ancho, largo) || this;
        _this.getArea = function () {
            return _this.largo * _this.largo;
        };
        return _this;
    }
    return Cuadrado;
}(Figura));
console.log(new Cuadrado(10, 10).getArea());
console.log(new Triangulo(10, 10).getArea());
console.log(new Circulo(10, 10).getArea());
