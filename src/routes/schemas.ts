import { checkSchema } from 'express-validator';

export const taskValidationSchema = {
  post: {
    createTask: checkSchema({
      title: {
        in: ['body'],
        isString: {
          errorMessage: 'El título debe ser una cadena de texto'
        },
        notEmpty: {
          errorMessage: 'El título no puede estar vacío'
        },
        isLength: {
          options: { max: 200 },
          errorMessage: 'El título debe tener máximo 200 caracteres'
        }
      },
      description: {
        in: ['body'],
        isString: {
          errorMessage: 'La descripción debe ser una cadena de texto'
        },
        notEmpty: {
          errorMessage: 'El título no puede estar vacío'
        },
      }
    })
  },
  put: {
    updateTask: checkSchema({
      title: {
        in: ['body'],
        optional: true,
        isString: {
          errorMessage: 'El título debe ser una cadena de texto'
        },
        notEmpty: {
          errorMessage: 'El título no puede estar vacío'
        },
        isLength: {
          options: { max: 200 },
          errorMessage: 'El título debe tener máximo 200 caracteres'
        }
      },
      description: {
        in: ['body'],
        optional: true,
        isString: {
          errorMessage: 'La descripción debe ser una cadena de texto'
        },
        notEmpty: {
          errorMessage: 'El título no puede estar vacío'
        },
      }
    })
  }
};
