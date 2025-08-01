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
var Persona = /** @class */ (function () {
    function Persona(nombre, edad, rol) {
        this.nombre = nombre;
        this.edad = edad;
        this.rol = rol;
    }
    return Persona;
}());
var Rol = /** @class */ (function () {
    function Rol() {
    }
    return Rol;
}());
var Estudiante = /** @class */ (function (_super) {
    __extends(Estudiante, _super);
    function Estudiante(escuela, promedio) {
        var _this = _super.call(this) || this;
        _this.escuela = escuela;
        _this.promedio = promedio;
        _this.obtenerDescripcion = function () {
            return "El estudiante va a ".concat(_this.escuela, ", y su promedio es ").concat(_this.promedio);
        };
        return _this;
    }
    return Estudiante;
}(Rol));
var yo = new Persona('facu', 17, new Estudiante('indu', 8.9));
console.log(yo.rol.obtenerDescripcion());
