# REGLAS DEL PROYECTO

El mensaje actual no contiene un bloque literal titulado “REGLAS DEL PROYECTO”. Para no inventar ni reescribir reglas, se conserva a continuación, tal cual, el bloque explícito “REGLAS DE TRABAJO (OBLIGATORIAS)” compartido previamente.

# REGLAS DE TRABAJO (OBLIGATORIAS)
1. Antes de modificar nada, audita el proyecto (framework, carpetas, estilos, componentes, rutas, cómo se despliega) y resúmelo en máximo 10 líneas.
2. Haz un respaldo antes de empezar: si el proyecto usa Git, crea la rama `mejoras-glazier`; si no, copia el proyecto a una carpeta `_respaldo/`. Trabaja siempre sobre ese respaldo seguro.
3. Mantén el stack actual. No migres de framework ni reescribas lo que ya funciona. Si el sitio es HTML/CSS/JS puro, usa módulos ES y `fetch` a `/data/*.json`, sin añadir frameworks.
4. Cambios mínimos y aditivos: edita los archivos existentes en lugar de regenerarlos enteros. Cualquier componente existente que no sea responsive se adapta según la sección 6 sin rehacer su diseño visual.
5. Puedes MEJORAR lo que veas débil (accesibilidad, rendimiento, orden, textos), pero NO eliminar contenido ni secciones existentes. Si algo debe eliminarse, pregunta antes.
6. La editabilidad es un requisito central: todo el código nuevo o modificado cumple la sección 4. Ante dos soluciones, elige la más simple de editar.
7. No borres archivos, no instales paquetes ni ejecutes comandos de terminal sin decirme antes qué vas a hacer y por qué.
8. No afirmes que algo funciona, pasa Lighthouse o cumple un criterio si no pudiste comprobarlo. Escribe "pendiente de verificar por el usuario" y deja el paso exacto para comprobarlo.
9. Al terminar cada fase entrega: archivos creados, modificados y sin tocar, con una línea por archivo.
