# Madrid · Editor de transporte público

Editor ferroviario 4.4 para explorar la red de Madrid, modificar estaciones y servicios, comparar escenarios y exportar planos y proyectos.

## Uso

Abre `Madrid_v4.4.html` directamente en un navegador de escritorio actualizado. Las capas y los datos están incluidos en el HTML. Consulta [la guía de uso](Guia_4.4.md).

Los proyectos se guardan en el almacenamiento local de cada navegador. No se sincronizan entre dispositivos ni se suben a un servidor. Usa **Exportar JSON** para conservar una copia y **Importar** para recuperarla. Al pasar de un archivo local a la web, exporta primero el proyecto e impórtalo en la nueva dirección.

## Publicación en Vercel

Importa este repositorio en Vercel. El archivo `vercel.json` configura el despliegue estático:

- Framework: **Other**.
- Comando de compilación: `node scripts/build.mjs`.
- Directorio de salida: `public`.
- Sin variables de entorno ni dependencias de ejecución.

La compilación copia el editor original a `public/index.html`, de modo que se abre en la raíz del sitio. También publica la plantilla CSV. La memoria PDF y los scripts de pruebas no se incluyen en el sitio.

Para generar los archivos localmente, con Node.js 22 o superior:

```sh
node scripts/build.mjs
```

## Verificación

Los scripts `Pruebas_*.py` existentes verifican el editor con Python 3, Playwright y Chromium. Consulta sus cabeceras para los requisitos.

## Datos

La guía describe la procedencia de las geometrías y referencias de CRTM, IGN y SCNE. Los escenarios de propuesta son hipótesis de estudio; este editor no es un servicio oficial de información de transporte.
