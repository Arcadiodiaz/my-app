module.exports = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',     // Nueva funcionalidad
        'fix',      // Corrección de bugs
        'docs',     // Cambios en documentación
        'style',    // Cambios de formato (espacios, comas, etc)
        'refactor', // Refactorización de código
        'perf',     // Mejoras de rendimiento
        'test',     // Agregar o modificar tests
        'chore',    // Tareas de mantenimiento
        'build',    // Cambios en el sistema de build
        'ci',       // Cambios en CI/CD
        'revert'    // Revertir un commit anterior
      ]
    ],
    'subject-case': [0] // Permite cualquier case en el subject
  }
};
