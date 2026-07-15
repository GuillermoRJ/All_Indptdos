class CuentaBancaria {
    titular: string;
    saldo: number;
    numeroCuenta: number;

    constructor(titular: string, numeroCuenta: number, saldoInicial: number) {
        console.log("\nSoy el constructor de la clase");
        this.titular = titular;
        this.numeroCuenta = numeroCuenta;
        this.saldo = saldoInicial;
    }
    consultarSaldo(): void {
        console.log("\n Titular: "+ this.titular );
        console.log("Saldo actual: $"+ this.saldo.toFixed(2) );
        console.log("Número de cuenta: "+ this.numeroCuenta );
    }
    depositar(cantidad: number): void {
        if(cantidad <= 0){
            console.log("La cantidad a depositar debe de ser mayor a 0. No procede el depósito")
        }else{
            this.saldo = this.saldo + cantidad;
            console.log("\nEl depósito fue exitoso");
            console.log("Nuevo saldo de la cuenta: "+ this.numeroCuenta + " es:$"+ this.saldo.toFixed(2) );
        }
    }
    retirar(cantidad: number): void {
        if(cantidad <= 0){
            console.log("La cantidad a retirar debe de ser mayor a 0. No procede el retiro");
            }else{
                if(cantidad > this.saldo){
                    console.log("Fondos insuficientes")                            
                }else{
                    this.saldo = this.saldo - cantidad;
                    console.log("\nRetiro exitoso");
                    console.log("Nuevo saldo de la cuenta: "+ this.numeroCuenta + " es: $"+ this.saldo.toFixed(2) );
                }
            }
    }
}

let cuenta1:CuentaBancaria;
cuenta1 = new CuentaBancaria("Juan Pérez", 12345, 1000);
cuenta1.consultarSaldo();

let cuenta2:CuentaBancaria;
cuenta2 = new CuentaBancaria("María López", 67890, 2000);
cuenta2.consultarSaldo();

cuenta1.depositar(5000);
cuenta1.consultarSaldo();

cuenta2.depositar(1800);
cuenta2.consultarSaldo();

cuenta1.retirar(1500);
cuenta1.consultarSaldo();

cuenta2.retirar(2800);
cuenta2.consultarSaldo();