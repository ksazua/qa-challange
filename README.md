# QA Challenge - Automated Testing Exercises

Este repositorio contiene la implementación de dos ejercicios de QA automatizados usando Cypress:

## Estructura del Proyecto

```
qa-challenge/
├── E2E-Exercise2/          # Pruebas E2E de flujo de compra en SauceDemo
│   ├── cypress/
│   ├── conclusiones.txt
│   ├── readme.txt
│   └── cypress.config.js
├── API-Exercise3/          # Pruebas API de PetStore
│   ├── cypress/
│   ├── conclusiones.txt
│   ├── readme.txt
│   └── cypress.config.js
├── cypress.config.js       # Configuración para ejecutar ambas pruebas
├── package.json
└── README.md               # Este archivo
```

## Requisitos Previos

- Node.js (versión 14 o superior)
- npm instalado

## Instalación

```bash
npm install
```

## Ejecución de Pruebas

### Ejecutar Todas las Pruebas (E2E + API)

```bash
npm test
```

Esto ejecutará todas las pruebas y generará un reporte combinado en `reports/mochawesome.html`.

### Ejecutar Solo Pruebas E2E

```bash
cd E2E-Exercise2
npm install
npm test
```

### Ejecutar Solo Pruebas API

```bash
cd API-Exercise3
npm install
npm test
```

## Reportes Generados

- **Reporte Combinado**: `reports/mochawesome.html` (después de `npm test`)
- **Reportes Individuales**: Ver `readme.txt` en cada carpeta de ejercicio

## Ejercicios Implementados

### Opción 2: Automatización E2E con SauceDemo
- Ubicación: `E2E-Exercise2/`
- Descripción: Pruebas end-to-end del flujo de compra completo
- Ver: `E2E-Exercise2/readme.txt` y `E2E-Exercise2/conclusiones.txt`

### Opción 3: Automatización APIs con PetStore
- Ubicación: `API-Exercise3/`
- Descripción: Pruebas de API REST para operaciones CRUD de usuarios
- Ver: `API-Exercise3/readme.txt` y `API-Exercise3/conclusiones.txt`

## Tecnologías Utilizadas

- **Cypress**: Framework de testing E2E y API
- **cypress-mochawesome-reporter**: Generación de reportes HTML detallados
- **Node.js**: Entorno de ejecución

## Notas Importantes
Para más detalles, consulte los archivos `readme.txt` y `conclusiones.txt` en cada carpeta de ejercicio.# qa-challange
