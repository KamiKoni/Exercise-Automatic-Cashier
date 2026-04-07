export class CuentaBancaria {
    private saldo: number;
    public readonly titular: string;
    public readonly numeroCuenta: string;

    constructor(titular: string, numeroCuenta: string, saldoInicial: number = 0) {
        this.titular = titular;
        this.numeroCuenta = numeroCuenta;
        if (saldoInicial < 0) {
            throw new Error("El saldo inicial no puede ser negativo.");
        }
        this.saldo = saldoInicial;
    }

    public consultarSaldo(): number {
        return this.saldo;
    }

    public depositar(cantidad: number): void {
        if (cantidad <= 0) {
            throw new Error("La cantidad a depositar debe ser mayor a cero.");
        }
        this.saldo += cantidad;
    }

    public retirar(cantidad: number): void {
        if (cantidad <= 0) {
            throw new Error("La cantidad a retirar debe ser mayor a cero.");
        }
        if (cantidad > this.saldo) {
            throw new Error("Fondos insuficientes en la cuenta.");
        }
        this.saldo -= cantidad;
    }
}
