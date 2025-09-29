document.addEventListener('DOMContentLoaded', function() {
    const scene = document.querySelector('a-scene');
    const startBtn = document.getElementById('btn-start');
    const stopBtn = document.getElementById('btn-stop');
    const changeViewBtn = document.getElementById('btn-change');
    const helpBtn = document.getElementById('btn-help');
    const animationBtn = document.getElementById('btn-animation');
    const videoBtn = document.getElementById('btn-video');
    const triviaBtn = document.getElementById('btn-trivia');
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    const objectItems = document.querySelectorAll('.object-item');
    const secondaryControls = document.getElementById('secondary-controls');
    
    // Inicializar el estado
    let isScannerActive = false;
    let currentView = 'default';
    
    // Sistema AR
    const mindarScene = document.querySelector('a-scene').components["mindar-image"];
    
    // Evento para iniciar el escáner
    startBtn.addEventListener('click', function() {
        if (!isScannerActive) {
            mindarScene.start();
            isScannerActive = true;
            updateStatus();
            showNotification("Escáner iniciado. Buscando marcadores...");
            
            // Mostrar controles secundarios
            secondaryControls.style.display = 'flex';
            document.body.classList.add('scanner-active');
        }
    });
    
    // Evento para detener el escáner
    stopBtn.addEventListener('click', function() {
        if (isScannerActive) {
            mindarScene.stop();
            isScannerActive = false;
            updateStatus();
            showNotification("Escáner detenido.");
            
            // Ocultar controles secundarios
            secondaryControls.style.display = 'none';
            document.body.classList.remove('scanner-active');
        }
    });
    
    // Evento para cambiar la vista (simulado)
    changeViewBtn.addEventListener('click', function() {
        currentView = currentView === 'default' ? 'alternative' : 'default';
        showNotification("Vista cambiada a modo " + (currentView === 'default' ? 'normal' : 'alternativo'));
    });
    
    // Evento para mostrar ayuda
    helpBtn.addEventListener('click', function() {
        showNotification("ScannerGol v1.0 - Realidad Aumentada con MindAR. Enfoca un marcador para ver objetos 3D.");
    });
    
    // Evento para play animación
    animationBtn.addEventListener('click', function() {
        showNotification("Reproduciendo animación...");
    });
    
    // Evento para play video
    videoBtn.addEventListener('click', function() {
        showNotification("Reproduciendo video...");
    });
    
    // Evento para trivia
    triviaBtn.addEventListener('click', function() {
        showNotification("Iniciando trivia interactiva...");
    });
    
    // Eventos para cambiar objetos
    objectItems.forEach(item => {
        item.addEventListener('click', function() {
            const objectType = this.getAttribute('data-object');
            showNotification("Objeto 3D cambiado a: " + objectType);
            // Aquí iría la lógica para cambiar el objeto 3D en la escena
        });
    });
    
    // Actualizar indicador de estado
    function updateStatus() {
        if (isScannerActive) {
            statusIndicator.classList.add('status-active');
            statusText.textContent = "Escáner activo - Detectando marcadores";
        } else {
            statusIndicator.classList.remove('status-active');
            statusText.textContent = "Escáner inactivo";
        }
    }
    
    // Mostrar notificación
    function showNotification(message) {
        // Crear elemento de notificación
        const notification = document.createElement('div');
        notification.style.position = 'fixed';
        notification.style.bottom = '80px';
        notification.style.left = '50%';
        notification.style.transform = 'translateX(-50%)';
        notification.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        notification.style.color = 'white';
        notification.style.padding = '12px 20px';
        notification.style.borderRadius = '8px';
        notification.style.zIndex = '10000';
        notification.style.transition = 'opacity 0.5s';
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Eliminar la notificación después de 3 segundos
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }
    
    // Simular que el escáner está listo después de un tiempo
    setTimeout(() => {
        showNotification("Sistema AR cargado y listo para usar. Haz clic en Iniciar para comenzar.");
    }, 2000);
});