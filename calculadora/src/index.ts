class calculadora {

    sumar(a: number, b: number): number {
        return a + b;
    }

    restar(a: number, b: number): number {
        return a - b;
    }

    multiplicar(a: number, b: number): number {
        return a * b;
    }

    dividir(a: number, b: number): number | string {

        if (b === 0) {
            return "Error: división por cero";
        }

        return a / b;
    }

    calcular(
        operacion: string,
        a: number,
        b: number
    ): number | string {

        switch (operacion) {

            case "sumar":
                return this.sumar(a, b);

            case "restar":
                return this.restar(a, b);

            case "multiplicar":
                return this.multiplicar(a, b);

            case "dividir":
                return this.dividir(a, b);

            default:
                return "Operación inválida";
        }
    }
}

const calc = new calculadora();
console.log(calc.calcular("sumar", 5, 4));