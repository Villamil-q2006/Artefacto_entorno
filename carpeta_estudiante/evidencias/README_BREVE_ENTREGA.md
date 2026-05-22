# README breve de entrega - AgroData Integridad Pro

## 1. Nombre del estudiante

Juan José Villamil
David Calderon



## 2. Descripción del artefacto

Explica brevemente qué hace la web.


La aplicación web **AgroData Integridad Pro** es una solución interactiva diseñada para la auditoría, análisis y diagnóstico de archivos de datos rurales en formatos planos (`.csv` y `.json`). Su objetivo principal es interceptar anomalías críticas en los registros consolidados del sector agropecuario —tales como la presencia de magnitudes numéricas negativas, identificadores estructurales duplicados o campos vacíos indispensables— antes de su procesamiento final o su persistencia. Los resultados métricos evaluados se grafican dinámicamente mediante diagramas de anillos integrados y permiten la exportación automática de reportes técnicos detallados en múltiples formatos para garantizar la consistencia operativa en entornos comerciales.

## 3. Tecnologías y librerías utilizadas

| Tecnología o librería | Función |
|---|---|
| **HTML** | Provee la estructura jerárquica y semántica del panel de control web, organizando los contenedores de métricas, tablas de datos y secciones del reporte. |
| **CSS** | Define la maquetación visual, los estilos de las tarjetas métricas y los indicadores visuales (badges de error, advertencia y éxito) para el usuario. |
| **JavaScript** | Controla el flujo lógico general de la aplicación web, coordinando las funciones de lectura, procesamiento de arrays y el renderizado en tiempo real. |
| **PapaParse** | Funciona como el motor de análisis sintáctico (parsing) encargado de mapear y convertir las líneas planas del archivo CSV en colecciones de objetos nativos indexables. |
| **Chart.js** | Genera y renderiza dinámicamente el gráfico circular (`doughnut chart`) para representar visualmente la proporción de datos válidos, advertencias y fallas críticas. |
| **SweetAlert2** | Despliega interfaces y ventanas emergentes personalizadas (`Swal.fire`) que alertan al usuario sobre el éxito o los riesgos detectados en el lote de datos. |
| **Font Awesome** | Suministra la librería de vectores e íconos gráficos esenciales incrustados en los encabezados y botones de control del sistema. |
| **jsPDF** | Ejecuta la construcción programática de documentos PDF en memoria, manejando la paginación, cálculo de coordenadas `Y` y su descarga automática. |

## 4. Cómo ejecutar el proyecto

Escribe los comandos utilizados.

```bash
npm install
npm run setup:libs
npm run check
npm run start
```

## 5. Errores encontrados

| Error | Archivo | Solución aplicada |
|---|---|---|
|  |  |  |

ningun error al instalar las dependencias


## 6. Conclusión

Explica qué aprendiste sobre manejo de archivos, datos simples, integridad y organización de información.

El desarrollo de esta solución demuestra que los datos de orígenes planos no son inherentemente confiables. Es indispensable implementar una capa lógica intermedia en JavaScript que valide la consistencia de tipos, la unicidad de las llaves y la coherencia numérica para evitar que datos corruptos afecten la toma de decisiones