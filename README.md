# Cajero Automático (POO + TypeScript)

Este proyecto es la solución al taller de construcción de un sistema de cajero automático utilizando TypeScript y Programación Orientada a Objetos (POO).

## 1. Tipos de Arquitectura de Software

La arquitectura de software es la estructura o estructuras fundamentales de un sistema, que comprende los componentes de software, las propiedades externas visibles de esos componentes y las relaciones entre ellos. A continuación se presentan algunos de los patrones más comunes:

| Arquitectura | Descripción breve | ¿Cuándo usarla? |
|--------------|-------------------|-----------------|
| **Monolítica** | Toda la aplicación (interfaz, lógica de negocio, acceso a datos) está contenida en un solo ejecutable independiente. | Ideal para proyectos pequeños o iniciales ('startups' o 'MVPs') donde se necesita velocidad de desarrollo y el enfoque principal es validar el producto. |
| **Capas (Layered)** | Separación de la aplicación en capas jerárquicas (ej. presentación, lógica de negocio, datos). Cada capa suele comunicarse solo con la capa inferior. | Proyectos tradicionales de complejidad media donde se busca separación de responsabilidades y facilidad de mantenimiento. (*Nota: Es ideal para este taller porque nos permite separar de manera clara los modelos, los servicios (lógica de negocio) y las utilidades, promoviendo orden en un contexto controlado.*) |
| **Microservicios** | La aplicación se compone de pequeños servicios independientes, débilmente acoplados, que se comunican a través de red. | Aplicaciones de gran escala donde múltiples equipos necesitan desarrollar, escalar y desplegar componentes independientemente. |
| **MVC** | Divide la aplicación en tres componentes: Model (Datos/Lógica), View (UI) y Controller (Maneja la entrada y actualiza). | Desarrollo de interfaces de usuario y aplicaciones web clásicas donde hay fuerte interacción usuario/vista. |
| **Hexagonal / Ports & Adapters** | Separa el núcleo de la aplicación de las tecnologías externas. La lógica está en el centro, y se comunica mediante puertos y adaptadores. | Proyectos con dominios donde la lógica de negocio debe permanecer altamente testeable e independiente frente a cambios en bases de datos o frameworks de UI. |

**¿Por qué Capas tiene sentido en este taller?**
Para un sistema de cajero simple, definir claramente una capa abstracta de modelo (`CuentaBancaria`) aislarla de los servicios o reglas del cajero (`CajeroService`) reduce el acoplamiento, aplica buenas prácticas de POO (como responsabilidades únicas) y hace intuitivo seguir el flujo de una transacción sin complicar la estructura inicial.

---

## 2. Genéricos en TypeScript

Los genéricos (*generics*) permiten crear componentes reutilizables capaces de trabajar con una variedad de tipos de datos de forma flexible sin perder la seguridad del tipo estricto.

- **¿Qué problema resuelven los genéricos?**
  Evitan la duplicación de código necesario para soportar diferentes tipos, y eliminan la necesidad de sacrificar la seguridad de los tipos o el autocompletado al recurrir al tipo comodín `any`.

- **¿Cuál es la diferencia entre usar `any` y usar un genérico `<T>`?**
  Al usar `any`, el compilador desactiva las comprobaciones de tipo de TypeScript. Con `<T>`, TypeScript captura el tipo específico que se provee, recordando con qué elemento se está operando, por ejemplo que al pasar un `string` a una función, obligatoriamente devuelva un `string`.

- **¿Cómo se declara una función genérica? ¿Y una clase genérica?**
  - **Función:** `function identidad<T>(valor: T): T { return valor; }`
  - **Clase:** 
    ```typescript
    class Caja<T> {
      contenido: T;
      constructor(c: T) { this.contenido = c; }
    }
    ```

- **¿Qué son las constraints (`<T extends ...>`)?**
  Son restricciones aplicadas a los tipos genéricos para asegurar que compartan un comportamiento mínimo. 
  *Ejemplo:* `function imprimirLongitud<T extends { length: number }>(item: T) { console.log(item.length); }`. Obliga a que `T` tanga la propiedad `.length`.
