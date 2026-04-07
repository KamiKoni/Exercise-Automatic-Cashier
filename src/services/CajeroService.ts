import { CuentaBancaria } from "../models/CuentaBancaria";
import { Result, encontrarElemento } from "../utils/validaciones";

export class CajeroService {
    private efectivoDisponible: number;
    private cuentas: CuentaBancaria[];

    constructor(efectivoInicial: number = 0) {
        if (efectivoInicial < 0) {
            throw new Error("El cajero no puede iniciar con efectivo negativo.");
        }
        this.efectivoDisponible = efectivoInicial;
        this.cuentas = [];
    }

    public agregarCuenta(cuenta: CuentaBancaria): void {
        this.cuentas.push(cuenta);
    }

    private buscarCuenta(numeroCuenta: string): Result<CuentaBancaria> {
        return encontrarElemento(this.cuentas, (c) => c.numeroCuenta === numeroCuenta);
    }

    public consultarSaldoCuenta(numeroCuenta: string): Result<number> {
        const cuentaResult = this.buscarCuenta(numeroCuenta);
        if (!cuentaResult.success) {
            return { success: false, error: cuentaResult.error };
        }
        return { success: true, data: cuentaResult.data.consultarSaldo() };
    }

    public depositarACuenta(numeroCuenta: string, cantidad: number): Result<number> {
        const cuentaResult = this.buscarCuenta(numeroCuenta);
        if (!cuentaResult.success) {
            return { success: false, error: cuentaResult.error };
        }

        try {
            cuentaResult.data.depositar(cantidad);
            // El efectivo en el cajero aumenta físicamente cuando se depositan billetes
            this.efectivoDisponible += cantidad;
            return { success: true, data: cuentaResult.data.consultarSaldo() };
        } catch (e: any) {
            return { success: false, error: e.message };
        }
    }

    public retirarDeCuenta(numeroCuenta: string, cantidad: number): Result<number> {
        const cuentaResult = this.buscarCuenta(numeroCuenta);
        if (!cuentaResult.success) {
            return { success: false, error: cuentaResult.error };
        }

        if (cantidad > this.efectivoDisponible) {
            return { success: false, error: "El cajero automático no tiene suficientes fondos físicos disponibles." };
        }

        try {
            // El dominio de la cuenta verifica que el usuario tenga saldo
            cuentaResult.data.retirar(cantidad);

            // Si el retiro es exitoso en la cuenta, dispensar billetes del cajero principal
            this.efectivoDisponible -= cantidad;
            return { success: true, data: cuentaResult.data.consultarSaldo() };
        } catch (e: any) {
            return { success: false, error: e.message };
        }
    }

    public consultarEfectivoCajero(): number {
        return this.efectivoDisponible;
    }
}
