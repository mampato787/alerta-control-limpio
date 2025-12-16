import './style.css';
import './app.css';
import * as L from 'leaflet'; // Importamos Leaflet

// Importaciones necesarias de Wails (bindings a Go)
import { Greet } from '../wailsjs/go/main/App';

// =================================================================================
// ⚠️ COMPROBACIÓN CLAVE PARA EL DESPLIEGUE WEB ⚠️
// Solo ejecutamos la lógica de Wails/Escritorio si la función 'runtime' existe.
// Si no existe, estamos en un navegador web puro y el backend de Go no está presente.
if (window.hasOwnProperty('runtime')) {

    // ************************************************************
    // *** ZONA 1: INYECCIÓN DE HTML (Contenedor del Mapa) ***
    // ************************************************************

    document.querySelector('#app')!.innerHTML = `
        <div id="map-container" style="width: 100%; height: 100vh; margin: 0; padding: 0;"></div>
    `;

    // ************************************************************
    // *** ZONA 2: INICIALIZACIÓN DE LÓGICA (Código de Mapa Leaflet) ***
    // ************************************************************

    document.addEventListener('DOMContentLoaded', () => {
        
        console.log("Inicializando Leaflet Map en modo ESCRITORIO...");

        // 1. Inicializa el mapa
        var map = L.map('map-container').setView([-34.6037, -58.3816], 13);
        
        // 2. Añade la capa base (OpenStreetMap)
        L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap contributors'
        }).addTo(map);

        // 3. Añade un marcador de ejemplo
        L.marker([-34.6037, -58.3816]).addTo(map)
            .bindPopup('¡Wails y Leaflet funcionan!')
            .openPopup();
            
        // 4. Forzar redibujo
        setTimeout(() => {
            if (map) { 
                map.invalidateSize();
                console.log("Leaflet: Tamaño del mapa recalculado (invalidateSize).");
            }
        }, 500); 
    });
    
} else {
    // Modo Web puro (Navegador). Aquí NO hay funciones de Go/Wails disponibles.
    console.log("Aplicación cargada en modo WEB puro. El backend de Go no está disponible.");
    
    // Opcional: Si quieres que el mapa se muestre sin datos de Go,
    // puedes copiar aquí la lógica de las ZONAS 1 y 2, pero quitando
    // cualquier llamada a las funciones de Go (como `Greet()`).
    document.querySelector('#app')!.innerHTML = `
        <div style="padding: 50px; text-align: center; color: white;">
            <h1>¡Modo Web!</h1>
            <p>La aplicación está en un navegador. Las funciones de escritorio (Wails/Go) están deshabilitadas.</p>
        </div>
    `;
}
// =================================================================================


// DECLARACIÓN GLOBAL (Necesario para las llamadas desde Go/Wails)
declare global {
    interface Window {
        greet: () => void; 
        runtime: any; // Importante para la comprobación de arriba
    }
}
