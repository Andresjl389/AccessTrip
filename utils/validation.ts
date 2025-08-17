import { ValidationError } from '../types';

/**
 * Validation utility functions
 */
export class Validator {
  /**
   * Validate if a string is not empty
   */
  static required(value: string, fieldName: string): ValidationError | null {
    if (!value || value.trim().length === 0) {
      return {
        field: fieldName,
        message: `${fieldName} es requerido`,
      };
    }
    return null;
  }

  /**
   * Validate minimum length
   */
  static minLength(value: string, min: number, fieldName: string): ValidationError | null {
    if (value.length < min) {
      return {
        field: fieldName,
        message: `${fieldName} debe tener al menos ${min} caracteres`,
      };
    }
    return null;
  }

  /**
   * Validate maximum length
   */
  static maxLength(value: string, max: number, fieldName: string): ValidationError | null {
    if (value.length > max) {
      return {
        field: fieldName,
        message: `${fieldName} no puede tener más de ${max} caracteres`,
      };
    }
    return null;
  }

  /**
   * Validate age range
   */
  static ageRange(value: string, min: number = 1, max: number = 150): ValidationError | null {
    const age = parseInt(value);
    
    if (isNaN(age)) {
      return {
        field: 'edad',
        message: 'La edad debe ser un número válido',
      };
    }
    
    if (age < min || age > max) {
      return {
        field: 'edad',
        message: `La edad debe estar entre ${min} y ${max} años`,
      };
    }
    
    return null;
  }

  /**
   * Validate URL format
   */
  static url(value: string): ValidationError | null {
    const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
    
    if (!urlPattern.test(value)) {
      return {
        field: 'url',
        message: 'Ingresa una URL válida',
      };
    }
    
    return null;
  }

  /**
   * Validate email format
   */
  static email(value: string): ValidationError | null {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailPattern.test(value)) {
      return {
        field: 'email',
        message: 'Ingresa un email válido',
      };
    }
    
    return null;
  }

  /**
   * Validate name (only letters and spaces)
   */
  static name(value: string, fieldName: string): ValidationError | null {
    const namePattern = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;
    
    if (!namePattern.test(value)) {
      return {
        field: fieldName,
        message: `${fieldName} solo debe contener letras y espacios`,
      };
    }
    
    return null;
  }

  /**
   * Validate numeric input
   */
  static numeric(value: string, fieldName: string): ValidationError | null {
    const numericPattern = /^\d+$/;
    
    if (!numericPattern.test(value)) {
      return {
        field: fieldName,
        message: `${fieldName} solo debe contener números`,
      };
    }
    
    return null;
  }

  /**
   * Validate person data
   */
  static validatePersonData(data: { name: string; lastName: string; age: string }) {
    const errors: ValidationError[] = [];

    // Validate name
    const nameError = this.required(data.name, 'Nombre') || this.name(data.name, 'Nombre');
    if (nameError) errors.push(nameError);

    // Validate lastName
    const lastNameError = this.required(data.lastName, 'Apellido') || this.name(data.lastName, 'Apellido');
    if (lastNameError) errors.push(lastNameError);

    // Validate age
    const ageRequiredError = this.required(data.age, 'Edad');
    if (ageRequiredError) {
      errors.push(ageRequiredError);
    } else {
      const ageRangeError = this.ageRange(data.age);
      if (ageRangeError) errors.push(ageRangeError);
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}