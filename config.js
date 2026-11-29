/* SnapRead · configuración de la versión independiente (GitHub Pages / dominio propio).
   Dentro de Claude esto se ignora: la IA y la cuenta las pone Claude.
   - googleClientId: ID de cliente OAuth web de Google Cloud (Credenciales → ID de cliente de OAuth → Aplicación web,
     con tu dominio y https://calory89.github.io en "Orígenes de JavaScript autorizados"). Vacío = entrar sin cuenta.
   - proxyUrl: URL de un proxy propio hacia la API de Claude (recomendado para usuarios reales: la clave no sale del servidor).
     Vacío = cada usuario puede pegar su propia clave de Anthropic en Perfil → IA (se queda solo en su móvil).
   - model: modelo de Claude para resúmenes y preguntas. */
window.SNAPREAD_CONFIG = {
  googleClientId: '',
  proxyUrl: '',
  model: 'claude-sonnet-5-5'
};
