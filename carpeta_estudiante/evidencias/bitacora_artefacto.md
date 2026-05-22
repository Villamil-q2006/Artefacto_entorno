# Bitácora del artefacto - Semana 11

## Nombre del estudiante
Juan José Villamil
David Calderon

## 1. Configuración del entorno

| Acción | Resultado obtenido | Captura o evidencia |
|---|---|---|
| Abrí el proyecto en VS Code | Estructura de directorios y archivos cargada en el espacio de trabajo de forma íntegra. | Completado con éxito |
| Ejecuté npm install | Instalación y descarga completa de los paquetes de desarrollo en la carpeta `node_modules`. | Completado con éxito |
| Ejecuté npm run setup:libs | Automatización completada. Se generó la carpeta `vendor/` con los archivos de distribución. | Completado con éxito |
| Ejecuté npm run check | Validación del entorno limpia, verificando la presencia de las librerías del proyecto. | Completado con éxito |
| Ejecuté npm run start | Servidor web local inicializado correctamente y escuchando peticiones en el puerto asignado. | Completado con éxito |

## 2. Archivos revisados

| Archivo | Qué contiene | Problema encontrado |
|---|---|---|
| data/produccion_base.csv | Registros históricos tabulados de cosecha rural. | Un registro con cantidad negativa (`P003`), un ID duplicado (`P005`) y uno sin fecha (`P008`). |
| data/datos_con_errores.csv | Set de pruebas extendido para simulación de fallos. | Presenta múltiples anomalías de tipos e inconsistencias estructurales de integridad. |
| data/inventario_base.json | Estructura de objetos con stock de insumos y semillas. | Se detectó un valor de existencias con signo negativo inválido (`INV002` con stock `-5`). |
| js/validators.js | Funciones core de validación de datos del sistema. | Bloques `TODO-ARTEFACTO` incompletos para detección de duplicados y valores menores a cero. |
| js/reports.js | Módulo de interacción con la API de generación PDF. | Estructura del documento incompleta; omitía renderizar la lista de fallos detallados. |

## 3. Problemas de integridad detectados

| Nº | Archivo | Registro o línea | Problema | Corrección propuesta |
|---|---|---|---|---|
| 1 | `produccion_base.csv` | Registro `P003` | Cantidad de producción registrada con un valor negativo (`-15`). | Modificar el valor a una cantidad entera positiva consistente con una cosecha real. |
| 2 | `produccion_base.csv` | Registro `P005` | Violación de unicidad de llave primaria. Comparte el mismo ID del registro `P004`. | Asignar un identificador secuencial único y actualizar los valores correlativos. |
| 3 | `inventario_base.json` | Registro `INV002` | Stock de almacén declarado con valor negativo (`-5`), inconsistente con la realidad física. | Sanear el atributo numérico asignando un stock real positivo basado en inventario. |

## 4. Mejoras aplicadas

| Archivo modificado | Cambio realizado | Por qué mejora el sistema |
|---|---|---|
| `js/validators.js` | Programación de filtros aritméticos y estructuras de control `Set`. | Permite interceptar datos corruptos antes de que contaminen las métricas del dashboard. |
| `js/reports.js` | Inclusión de algoritmos de segmentación y manejo de coordenadas Y dinámicas. | Garantiza reportes exportables legibles, profesionales y capaces de soportar múltiples páginas. |
| `data/produccion_base.csv` | Limpieza y normalización de las tuplas del archivo plano de datos. | Restablece la coherencia de los indicadores y elimina las distorsiones en los gráficos. |

## 5. Conclusión
A través de este laboratorio se asimilaron las bases del control de calidad de datos en el frontend. Se evidenció cómo las debilidades en la captura de información pueden mitigarse mediante una programación defensiva estructurada en JavaScript, asegurando la consistencia operativa indispensable para cualquier plataforma empresarial de reportes.