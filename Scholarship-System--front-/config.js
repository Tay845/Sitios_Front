// config.js
// Cambiar esta URL cuando despliegue
window.API_CONFIG = {
  API_BASE_URL: "http://localhost:3000/api" // ejemplo: backend local, tenemos que hostear las apis tambien
};

/* Ejemplo de como se utilizaria el api
const baseUrl = window.API_CONFIG.API_BASE_URL;
fetch(`${baseUrl}/auth/login`, { method: 'POST', body: JSON.stringify(data), headers: {'Content-Type':'application/json'} })
*/