export type Result<T> =
    | { success: true; data: T }
    | { success: false; error: string };

/**
 * Función genérica que devuelve un error si un valor es nulo o indefinido.
 */
export function asegurarDefinido<T>(valor: T | null | undefined, nombreVariable: string = "El valor"): Result<T> {
    if (valor === null || valor === undefined) {
        return { success: false, error: `${nombreVariable} no puede ser nulo o indefinido.` };
    }
    return { success: true, data: valor };
}

/**
 * Función genérica para encontrar un elemento en un arreglo usando un predicado.
 */
export function encontrarElemento<T>(arreglo: T[], predicado: (item: T) => boolean): Result<T> {
    if (!arreglo || arreglo.length === 0) {
        return { success: false, error: "El arreglo está vacío." };
    }

    const elemento = arreglo.find(predicado);

    if (elemento) {
        return { success: true, data: elemento };
    } else {
        return { success: false, error: "Elemento no encontrado en el arreglo." };
    }
}
