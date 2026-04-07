import { CuentaBancaria } from "./models/CuentaBancaria";
import { CajeroService } from "./services/CajeroService";

function imprimirSeparador() {
    console.log("--------------------------------------------------");
}

console.log("=== INICIANDO SISTEMA DE CAJERO AUTOMÁTICO ===\n");

// 1. Instanciar cuentas bancarias
const cuentaAna = new CuentaBancaria("Ana García", "001", 500);
const cuentaLuis = new CuentaBancaria("Luis Pérez", "002", 100);

// 2. Iniciar el Cajero Automático con un fondo físico
const cajero = new CajeroService(1000);
cajero.agregarCuenta(cuentaAna);
cajero.agregarCuenta(cuentaLuis);

console.log(`Cajero iniciado con $${cajero.consultarEfectivoCajero()} físicos.`);
imprimirSeparador();

// CASO 1: Consultar Saldo
console.log("[CASO 1] Consultar saldo de Ana");
const saldoAna = cajero.consultarSaldoCuenta("001");
console.log(saldoAna);
imprimirSeparador();

// CASO 2: Depositar dinero
console.log("[CASO 2] Luis (002) deposita $200");
const depositoLuis = cajero.depositarACuenta("002", 200);
console.log("Resultado depósito Luis:", depositoLuis);
console.log(`Efectivo físico en cajero ahora: $${cajero.consultarEfectivoCajero()}`);
imprimirSeparador();

// CASO 3: Retirar efectivo con éxito
console.log("[CASO 3] Ana (001) retira $300 (tiene $500)");
const retiroExitoso = cajero.retirarDeCuenta("001", 300);
console.log("Resultado retiro Ana:", retiroExitoso);
console.log(`Efectivo físico en cajero ahora: $${cajero.consultarEfectivoCajero()}`);
imprimirSeparador();

// CASO 4: Validar que el cajero tenga fondos suficientes
console.log("[CASO 4] Ana (001) intenta retirar $1000");
// Le depositamos $1000 virtuales más a Ana para que ella tenga saldo en su cuenta pero el cajero NO tenga el físico
cuentaAna.depositar(1000);
const retiroSinFondosCajero = cajero.retirarDeCuenta("001", 1000);
console.log("Resultado retiro cajero sin fondos:", retiroSinFondosCajero);
imprimirSeparador();

// CASO 5: Validar que el usuario no retire más de lo que tiene
console.log("[CASO 5] Luis (002) intenta retirar $500 (Solo tiene $300)");
const retiroSinFondosUsuario = cajero.retirarDeCuenta("002", 500);
console.log("Resultado retiro usuario sin fondos:", retiroSinFondosUsuario);
imprimirSeparador();

// CASO 6: Demostrar validación de funciones genéricas al buscar cuenta inexistente
console.log("[CASO 6] Generics: Consultar cuenta que no existe (999)");
const consultaFalsa = cajero.consultarSaldoCuenta("999");
console.log("Resultado:", consultaFalsa);
imprimirSeparador();

console.log("=== FIN DE LAS PRUEBAS MANUALES ===");
