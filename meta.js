'use strict';

(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.Meta = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  var FASE = Object.freeze({ IDEA: 1, DEFINICION: 2, DISENO: 3, CONSTRUCCION: 4, VALIDACION: 5, LANZAMIENTO_Y_MANTENIMIENTO: 6, DESCARTADA: 7 });
  var ESTADO_FASE = Object.freeze({ PENDIENTE: 0, EN_CURSO: 1, BLOQUEADA: 2, EN_REVISION: 3, COMPLETADA: 4 });
  var TIPO_PROYECTO = Object.freeze({ PROYECTO: 'proyecto', AREA: 'area', RECURSO: 'recurso', ARCHIVO: 'archivo' });

  var PROYECTO = {
    objetivo: 'Cotizador web de eventos empresariales que genera la cotización en PDF.',
    fase: FASE.VALIDACION,
    fase_estado: ESTADO_FASE.EN_CURSO,
    fases_completadas: 4,
    tipo: TIPO_PROYECTO.PROYECTO
  };

  return {
    PROYECTO: PROYECTO,
    FASE: FASE,
    ESTADO_FASE: ESTADO_FASE,
    TIPO_PROYECTO: TIPO_PROYECTO
  };
});
