/* Mensajes informativos y errores escritos en snake_case por convención */
const messages = {
    prompts: {
        SELECT_OPERATION: `ℹ️ ¿Qué operación quieres realizar?\nSelecciona una opción:\n1. Suma 2. Resta 3. Multiplicación 4. División`,
        OP_NUMBER: (pos, name) => `✏️ Ingresa el dígito n° ${pos} a ${name}`, 
    },
    result: {
        OP_RESULT: (res) => `El resultado es: ${res}`
    },
    errors: {
        NULL_OPTION: "⚠️ Por favor ingresa una opción numérica válida.",
        NOT_NUMBER: "⚠️ Se esperaba un número, el dato ingresado es inválido.",
        DIVIDE_BY_ZERO: "⚠️ No se puede dividir por cero."
    }
}

/* Helpers o funciones que se reutilzan */
const helpers = {
  makeOperation: (op) => {
    let res = 0;
   
    // Recorriendo un arreglo de dos digitos utilizando map como se pide en el documento
    Array.from({ length: 2 })
      .map((_, pos) => {
        return prompt(
          messages.prompts.OP_NUMBER(pos + 1, op === 1 ? "sumar" : op === 2 ? "restar" : op === 3 ? "mutliplicar" : op === 4 ? "dividir" : ""),
        );
      })
      // En lugar de comprobar los tipos, se utiliza filter (como se pide en el documento) para extraer todas las variables que no son un número
      .filter((n) => !isNaN(Number(n)) && n !== null && n.trim() !== "")
      .forEach((n, pos) => {
        n = Number(n);
        if (pos === 0) {
            res = n; // Se utiliza el primer número como valor inicial para que funcionen todas las operaciones
        } else {
            switch (op) {
            case 1:
                res += n;
                break;
            case 2:
                res -= n;
                break;
            case 3:
                res *= n;
                break;
            case 4:
                if (pos === 1 && n === 0) {
                    res = null;
                    break;
                } else {
                    res /= n;
                    break;
                }
            }
        }
      });
    return res;
  },
};
/* Objeto donde cada propiedad representa una operación aritmética */ 
const operations = {
    addition: (op) => {
        alert(messages.result.OP_RESULT((helpers.makeOperation(op))));
    },
    substraction: (op) => {
        alert(messages.result.OP_RESULT((helpers.makeOperation(op))));
    },
    multiplication: (op) => {
        alert(messages.result.OP_RESULT((helpers.makeOperation(op))));
    },
    division: (op) => {
       const result = helpers.makeOperation(op);
       if (result === null) {
        alert(messages.errors.DIVIDE_BY_ZERO);
       } else {
        alert(messages.result.OP_RESULT(result));
       }
    }
    };

function getUserData() {
  // Se usa console.log para indicar el momento en el que empieza la ejecucion de la función y cuando termina
  console.log("-- Proceso iniciado --")
  let userInput = "";`
  `
  do {
    userInput = Number(prompt(messages.prompts.SELECT_OPERATION));
    if (isNaN(userInput) || ![1, 2, 3, 4].includes(userInput)) {
      alert(messages.errors.NULL_OPTION)
    }
  } while (isNaN(userInput) || ![1, 2, 3, 4].includes(userInput))

  switch (userInput) {
    case 1:
        operations.addition(1);
        console.log("-- Proceso finalizado --")
        break;
    case 2:
        operations.substraction(2);
        console.log("-- Proceso finalizado --")
        break;
    case 3:
        operations.multiplication(3);
        console.log("-- Proceso finalizado --")
        break;
    case 4:
        operations.division(4);
        console.log("-- Proceso finalizado --")
      break;
    default: 
        console.log("-- Proceso finalizado --")
    }

}

getUserData();
