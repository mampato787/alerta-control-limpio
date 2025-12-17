import L from 'leaflet';

// Función para iniciar el mapa
function initMap() {
    const container = document.getElementById('map-container');
    
    if (container) {
        // 1. Crear el mapa centrado en Buenos Aires (puedes cambiar las coordenadas)
        const map = L.map('map-container').setView([-34.6037, -58.3816], 13);

        // 2. Cargar los "cuadritos" del mapa (OpenStreetMap)
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '&copy; OpenStreetMap contributors'
        }).addTo(map);

        // 3. Añadir un marcador
        L.marker([-34.6037, -58.3816]).addTo(map)
            .bindPopup('¡El mapa funciona!')
            .openPopup();

        // 4. Forzar que el mapa se dibuje bien
        setTimeout(() => {
            map.invalidateSize();
        }, 500);
        
        console.log("Mapa cargado con éxito.");
    } else {
        console.error("No se encontró el contenedor del mapa.");
    }
}

// Ejecutar cuando la página esté lista
window.addEventListener('DOMContentLoaded', initMap);
