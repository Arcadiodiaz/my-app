# Convenciones de Commits

Este proyecto usa [Conventional Commits](https://www.conventionalcommits.org/es/) para mantener un historial de commits claro y estructurado.

## Formato

```
<tipo>[scope opcional]: <descripción>

[cuerpo opcional]

[nota de pie opcional]
```

## Tipos permitidos

- **feat**: Nueva funcionalidad
- **fix**: Corrección de bugs
- **docs**: Cambios en documentación
- **style**: Cambios de formato (espacios, comas, etc, sin cambios en código)
- **refactor**: Refactorización de código (sin cambiar funcionalidad)
- **perf**: Mejoras de rendimiento
- **test**: Agregar o modificar tests
- **chore**: Tareas de mantenimiento (actualizar dependencias, configuración, etc)
- **build**: Cambios en el sistema de build
- **ci**: Cambios en CI/CD
- **revert**: Revertir un commit anterior

## Ejemplos

```bash
# Agregar nueva funcionalidad
git commit -m "feat: agregar formulario de contacto"

# Corregir un bug
git commit -m "fix: corregir validación de email en formulario"

# Agregar documentación
git commit -m "docs: actualizar README con instrucciones de instalación"

# Refactorizar código
git commit -m "refactor: extraer lógica de validación a hook personalizado"

# Con scope (opcional)
git commit -m "feat(auth): implementar login con Google"

# Con breaking change
git commit -m "feat!: cambiar estructura de respuesta de API"
```

## Validación automática

Los commits son validados automáticamente usando:
- **commitlint**: Valida que el mensaje siga el formato
- **husky**: Hook de Git que ejecuta la validación antes de aceptar el commit

Si tu commit no cumple con el formato, será rechazado con un mensaje de error.

## Commitizen (opcional)

Si prefieres un asistente interactivo para crear commits:

```bash
# Instalar commitizen
pnpm add -D commitizen cz-conventional-changelog

# Configurar en package.json
"config": {
  "commitizen": {
    "path": "cz-conventional-changelog"
  }
}

# Usar el asistente
pnpm exec cz
```
