// DIAGNÓSTICO INICIAL
console.log("🔍 INICIANDO DIAGNÓSTICO...");
console.log("Página actual:", window.location.pathname);

// Detectar página actual
function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('conmebol')) return 'conmebol';
    if (path.includes('concacaf')) return 'concacaf';
    if (path.includes('afc')) return 'afc';
    if (path.includes('ofc')) return 'ofc';
    return 'inicio';
}

// ===== FUNCIÓN PARA PÁGINA DE INICIO =====
function initIndexPage() {
    console.log("🏠 Inicializando página de inicio");
    
    document.querySelectorAll('.region-btn').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.transition = 'all 0.3s ease';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    console.log("✅ Página de inicio configurada");
}

// Configuración por página
const pageConfig = {
    'conmebol': {
        mindFile: 'conmebol.mind',
        title: 'Copa América',
        countries: ['argentina', 'brzl', 'ecuador'],
        description: 'CONMEBOL - Explora las banderas de Sudamérica'
    },
    'concacaf': {
        mindFile: 'concacaf.mind', 
        title: 'Copa Oro',
        countries: ['mexico', 'canada', 'eua'],
        description: 'CONCACAF - Banderas de Norte y Centroamérica'
    },
    'afc': {
        mindFile: 'afc.mind',
        title: 'Copa Asiática', 
        countries: ['corea','iran','japon', 'jordania', 'uzbekistan'],
        description: 'AFC - Bandera de Asia'
    },
    'ofc': {
        mindFile: 'ofc.mind',
        title: 'Copa OFC', 
        countries: ['aussie', 'nuevazelanda'],
        description: 'OFC - Banderas Oceanía'
    }
};

// Configuración de targets POR PÁGINA
const countryTargetsByPage = {
    'conmebol': {
        'argentina': {
            indices: [0, 1, 2, 3],
            class: 'argentina-content',
            dataKey: 'argentina',
            videoId: 'videoArgentina'
        },
        'brzl': {
            indices: [4, 5, 6, 7], 
            class: 'brzl-content',
            dataKey: 'brzl',
            videoId: 'videoBrzl'
        },
        'ecuador': {
            indices: [8, 9, 10, 11],
            class: 'ecuador-content', 
            dataKey: 'ecuador',
            videoId: 'videoEcua'
        }
    },
    'concacaf': {
        'mexico': {
            indices: [0, 1, 2, 3, 4],
            class: 'mexico-content',
            dataKey: 'mexico',
            videoId: 'videoMexico'
        },
        'canada': {
            indices: [5, 6, 7, 8, 9],
            class: 'canada-content',
            dataKey: 'canada',
            videoId: 'videoCanada'
        },
        'eua': {
            indices: [10, 11, 12, 13, 14],
            class: 'eua-content',
            dataKey: 'eua',
            videoId: 'videoEua'
        }
    },
    'afc': {
        'corea': {
            indices: [0, 1, 2],
            class: 'corea-content',
            dataKey: 'corea',
            videoId: 'videoCorea'
        },
        'iran': {
            indices: [3, 4, 5],
            class: 'iran-content',
            dataKey: 'iran',
            videoId: 'videoIran'
        },
        'japon': {
            indices: [6, 7, 8],
            class: 'japon-content',
            dataKey: 'japon',
            videoId: 'videoJapon'
        },
        'jordania': {
            indices: [9, 10, 11],
            class: 'jordania-content',
            dataKey: 'jordania',
            videoId: 'videoJord'
        },
        'uzbekistan': {
            indices: [12, 13, 14],
            class: 'uzbekistan-content',
            dataKey: 'uzbekistan',
            videoId: 'videoUzbk'
        }
    },
    'ofc': {
        'aussie': {
            indices: [0, 1, 2, 3, 4],
            class: 'aussie-content',
            dataKey: 'aussie',
            videoId: 'videoAussie'
        },
        'nuevazelanda': {
            indices: [5, 6, 7, 8, 9],
            class: 'nuevazelanda-content',
            dataKey: 'nuevazelanda',
            videoId: 'videoNewZ'
        }
    }
};

document.addEventListener('DOMContentLoaded', function() {
    // FIX PARA EL CURSOR - Forzar cursor normal
    setTimeout(() => {
        const canvas = document.querySelector('.a-canvas');
        if (canvas) {
            canvas.style.cursor = 'default';
            
            // Observar cambios en el cursor
            const observer = new MutationObserver(() => {
                if (canvas.style.cursor === 'grab' || canvas.style.cursor === 'pointer') {
                    canvas.style.cursor = 'default';
                }
            });
            
            observer.observe(canvas, { 
                attributes: true, 
                attributeFilter: ['style'] 
            });
        }
    }, 1000);

    console.log("🔍 INICIANDO SISTEMA AR...");

    // Verificar WebGL
    function checkWebGLSupport() {
        console.log("🔍 VERIFICANDO COMPATIBILIDAD WEBGL:");
        
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        
        if (gl && gl instanceof WebGLRenderingContext) {
            console.log("✅ WebGL compatible");
            return true;
        } else {
            console.log("❌ WebGL NO compatible");
            showNotification("Error: WebGL no está disponible en tu navegador");
            return false;
        }
    }

    if (!checkWebGLSupport()) {
        showNotification("⚠️ Actualiza tu navegador o habilita WebGL");
    }

    const currentPage = getCurrentPage();
    
    // Si es página de inicio, solo configurar botones bonitos
    if (currentPage === 'inicio') {
        initIndexPage();
        return;
    }
    
    // Si es página AR, continuar con configuración
    const config = pageConfig[currentPage];
    const scene = document.querySelector('a-scene');
    
    if (scene && config) {
        scene.setAttribute('mindar-image', `imageTargetSrc: ./assets/${config.mindFile}; autoStart: true;`);
    }

    // Obtener configuración de países para la página actual
    const countryTargets = countryTargetsByPage[currentPage] || {};

    // Variables globales
    let currentCountry = null;
    let isScannerActive = true;
    let isAnimating = false;
    let triviaActive = false;
    let scoreboardVisible = false;
    let isSubmenuOpen = false;
    let currentVideoFilter = 'none';
    let isVideoPlaying = false;
    let homeGoals = 0;
    let awayGoals = 0;
    let matchTimer = null;
    let matchSeconds = 0;
    let data = {};
    let filterButtons = [];
    let currentTriviaQuestions = [];
    let currentQuestionIndex = -1;
    let usedQuestionIndices = [];
    let triviaScore = 0;
    let totalTriviaQuestions = 0;

    // Elementos del DOM
    const startBtn = document.getElementById('btn-start');
    const stopBtn = document.getElementById('btn-stop');
    const changeViewBtn = document.getElementById('btn-change');
    const helpBtn = document.getElementById('btn-help');
    const animationBtn = document.getElementById('btn-animation');
    const triviaBtn = document.getElementById('btn-trivia');
    const statsBtn = document.getElementById('btn-stats');
    const statusIndicator = document.getElementById('status-indicator');
    const statusText = document.getElementById('status-text');
    const secondaryControls = document.getElementById('secondary-controls');
    const infoPanel = document.getElementById('info-panel');
    const infoTitle = document.getElementById('info-title');
    const infoDescription = document.getElementById('info-description');
    const closeInfo = document.getElementById('close-info');
    const triviaPanel = document.getElementById('trivia-panel');
    const triviaQuestion = document.getElementById('trivia-question');
    const triviaOptions = document.querySelectorAll('.trivia-option');
    const triviaFeedback = document.getElementById('trivia-feedback');
    const feedbackText = document.getElementById('feedback-text');
    const triviaClose = document.getElementById('trivia-close');
    const scoreboardPanel = document.getElementById('scoreboard-panel');
    const closeScoreboard = document.getElementById('close-scoreboard');
    const homeScore = document.getElementById('home-score');
    const awayScore = document.getElementById('away-score');
    const matchTime = document.getElementById('match-time');
    const possession = document.getElementById('possession');
    const shots = document.getElementById('shots');
    const fouls = document.getElementById('fouls');
    const addHomeGoal = document.getElementById('add-home-goal');
    const addAwayGoal = document.getElementById('add-away-goal');
    const helpSidebar = document.getElementById('help-sidebar');
    const closeHelp = document.getElementById('close-help');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const introVideoBtn = document.getElementById('intro-video-btn');
    const btnPlayPause = document.getElementById('btn-play-pause');
    const btnVideoFilters = document.getElementById('btn-video-filters');
    const btnStopVideo = document.getElementById('btn-stop-video');
    const videoSubmenu = document.getElementById('video-submenu');

    const headerTitle = document.querySelector('header h1');
    const headerSubtitle = document.querySelector('.subtitle');
    const instructions = document.querySelector('.instructions');

    // Cargar datos JSON
    fetch("info.json")
        .then((res) => {
            if (!res.ok) throw new Error("No se pudo cargar info.json");
            return res.json();
        })
        .then((json) => {
            data = json;
            console.log("✅ Datos cargados: ", data);
        })
        .catch((err) => {
            console.error("❌ Error cargando info.json: ", err);
            data = {};
        });

    // ===== FUNCIÓN MEJORADA PARA CONFIGURAR EVENTOS =====
    function setupTargetEvents() {
        console.log("🔄 Configurando eventos para países de:", currentPage);
        console.log("📋 Países disponibles:", Object.keys(countryTargets));
        
        Object.keys(countryTargets).forEach(country => {
            const config = countryTargets[country];
            
            config.indices.forEach(index => {
                const targetId = `target-${country}-${index}`;
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    console.log(`✅ Target encontrado: ${targetId}`);
                    
                    // Target encontrado
                    targetElement.addEventListener('targetFound', function(event) {
                        console.log(`🎯 ${country.toUpperCase()} detectado en target ${index}`);
                        
                        currentCountry = country;
                        
                        // Mostrar todos los elementos de este país
                        showCountryContent(country);
                        
                        // Mostrar información
                        showCountryInfo(country);
                        
                        // Precargar video del país
                        preloadCountryVideo(country);
                        
                        showNotification(`¡${data[country]?.titulo || country} detectado!`);
                    });

                    // Target perdido
                    targetElement.addEventListener('targetLost', function(event) {
                        console.log(`❌ ${country.toUpperCase()} perdido en target ${index}`);
                        
                        if (currentCountry === country) {
                            // Ocultar todos los elementos de este país
                            hideCountryContent(country);
                            currentCountry = null;
                            hideCountryInfo();
                            
                            // Detener video si estaba reproduciéndose
                            if (isVideoPlaying) {
                                stopCurrentVideo();
                            }
                            
                            // Detener animaciones
                            if (isAnimating) {
                                stopUniversalAnimation();
                            }
                        }
                    });
                    
                } else {
                    console.log(`ℹ️ Target no presente en esta página: ${targetId}`);
                }
            });
        });
    }

    // ===== FUNCIÓN PARA PRECARGAR VIDEO DEL PAÍS =====
    function preloadCountryVideo(country) {
        const videoConfig = countryTargets[country];
        if (!videoConfig || !videoConfig.videoId) return;
        
        const videoElement = document.querySelector(`#${videoConfig.videoId}`);
        if (videoElement && videoElement.load) {
            console.log(`📹 Precargando video: ${videoConfig.videoId}`);
            videoElement.load();
        }
    }

    // Mostrar contenido de un país
    function showCountryContent(country) {
        const elements = document.querySelectorAll(`.${countryTargets[country].class}`);
        elements.forEach(element => {
            element.setAttribute('visible', 'true');
        });
        console.log(`👁️ Mostrando contenido de ${country}: ${elements.length} elementos`);
    }

    // Ocultar contenido de un país
    function hideCountryContent(country) {
        const elements = document.querySelectorAll(`.${countryTargets[country].class}`);
        elements.forEach(element => {
            element.setAttribute('visible', 'false');
        });
        console.log(`👁️ Ocultando contenido de ${country}`);
    }

    // Mostrar información del país
    function showCountryInfo(country) {
        if (!infoPanel || !infoTitle || !infoDescription) return;
        
        if (data[country]) {
            infoTitle.textContent = data[country].titulo;
            infoDescription.textContent = data[country].descripcion;
            infoPanel.classList.remove('hidden');
            
            // Crear overlay
            const overlay = document.createElement('div');
            overlay.className = 'overlay';
            overlay.style.display = 'block';
            document.body.appendChild(overlay);
        }
    }

    // Ocultar información del país
    function hideCountryInfo() {
        if (!infoPanel) return;
        
        infoPanel.classList.add('hidden');
        
        const overlay = document.querySelector('.overlay');
        if (overlay) {
            overlay.remove();
        }
    }

    // ===== SISTEMA DE VIDEO CORREGIDO =====
    function playCurrentVideo() {
        if (!currentCountry) {
            showNotification("Primero detecta una bandera");
            return;
        }
        
        console.log(`🎬 Intentando reproducir video para: ${currentCountry}`);
        
        const videoConfig = countryTargets[currentCountry];
        if (!videoConfig || !videoConfig.videoId) {
            showNotification("❌ No hay video configurado para este país");
            return;
        }
        
        // Obtener el elemento de video asset
        const videoAsset = document.querySelector(`#${videoConfig.videoId}`);
        if (!videoAsset) {
            console.error(`❌ Video asset no encontrado: ${videoConfig.videoId}`);
            showNotification("❌ Video no disponible");
            return;
        }
        
        // BUSCAR LOS ELEMENTOS DE VIDEO ESPECÍFICOS PARA ESTE PAÍS
        const videoElements = [];
        videoConfig.indices.forEach(index => {
            const videoElementId = `video-${currentCountry}-${index}`;
            const videoElement = document.getElementById(videoElementId);
            if (videoElement) {
                videoElements.push(videoElement);
            }
        });
        
        console.log(`📹 Encontrados ${videoElements.length} elementos de video para ${currentCountry}`, videoElements);
        
        if (videoElements.length === 0) {
            showNotification("❌ No se encontraron elementos de video");
            console.log("🔍 Buscando elementos con pattern:", `video-${currentCountry}-`);
            return;
        }
        
        try {
            // Configurar el video asset
            videoAsset.muted = true; // Importante para autoplay
            videoAsset.loop = true;
            videoAsset.playsInline = true;
            videoAsset.setAttribute('webkit-playsinline', 'true');
            
            // Mostrar y reproducir en todos los elementos de video
            let videoStarted = false;
            
            videoElements.forEach((videoElement, index) => {
                console.log(`🎬 Procesando video elemento ${index}:`, videoElement.id);
                
                // Hacer visible el elemento de video
                videoElement.setAttribute('visible', 'true');
                
                // Aplicar filtro actual si existe
                if (currentVideoFilter !== 'none') {
                    videoElement.classList.add(`video-filter-${currentVideoFilter}`);
                }
            });
            
            // Intentar reproducir el video
            const playPromise = videoAsset.play();
            
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    console.log("✅ Video reproducido exitosamente");
                    videoStarted = true;
                    
                    showNotification(`🎬 Reproduciendo: ${data[currentCountry]?.titulo || currentCountry}`);
                    
                    isVideoPlaying = true;
                    if (btnPlayPause) {
                        btnPlayPause.innerHTML = '<i class="fas fa-pause"></i><span>Pausar</span>';
                        btnPlayPause.classList.add('playing');
                    }
                    
                }).catch(error => {
                    console.error("❌ Error al reproducir video:", error);
                    showNotification("👆 Toca la pantalla para activar el video");
                    
                    // Agregar event listener para interacción del usuario
                    const startVideoOnInteraction = () => {
                        videoAsset.play().then(() => {
                            console.log("✅ Video activado por interacción del usuario");
                            showNotification(`🎬 Reproduciendo: ${data[currentCountry]?.titulo || currentCountry}`);
                            isVideoPlaying = true;
                            if (btnPlayPause) {
                                btnPlayPause.innerHTML = '<i class="fas fa-pause"></i><span>Pausar</span>';
                                btnPlayPause.classList.add('playing');
                            }
                        }).catch(e => {
                            console.error("Error en reproducción por interacción:", e);
                        });
                        
                        document.removeEventListener('click', startVideoOnInteraction);
                        document.removeEventListener('touchstart', startVideoOnInteraction);
                    };
                    
                    document.addEventListener('click', startVideoOnInteraction);
                    document.addEventListener('touchstart', startVideoOnInteraction);
                });
            }
            
        } catch (error) {
            console.error("❌ Error general con video:", error);
            showNotification("❌ Error al reproducir el video");
        }
    }

    function pauseCurrentVideo() {
        if (!currentCountry || !isVideoPlaying) return;
        
        const videoConfig = countryTargets[currentCountry];
        if (!videoConfig || !videoConfig.videoId) return;
        
        const videoAsset = document.querySelector(`#${videoConfig.videoId}`);
        if (videoAsset && videoAsset.pause) {
            videoAsset.pause();
        }
        
        isVideoPlaying = false;
        if (btnPlayPause) {
            btnPlayPause.innerHTML = '<i class="fas fa-play"></i><span>Reproducir</span>';
            btnPlayPause.classList.remove('playing');
        }
        
        showNotification("⏸️ Video pausado");
    }

    function stopCurrentVideo() {
        if (!currentCountry) return;
        
        const videoConfig = countryTargets[currentCountry];
        if (!videoConfig) return;
        
        // Ocultar todos los elementos de video del país
        const videoElements = [];
        videoConfig.indices.forEach(index => {
            const videoElementId = `video-${currentCountry}-${index}`;
            const videoElement = document.getElementById(videoElementId);
            if (videoElement) {
                videoElements.push(videoElement);
            }
        });
        
        videoElements.forEach(videoElement => {
            videoElement.setAttribute('visible', 'false');
            // Remover filtros
            videoElement.classList.remove(
                'video-filter-blue', 
                'video-filter-yellow', 
                'video-filter-pink', 
                'video-filter-sepia'
            );
        });
        
        // Pausar y resetear el video asset
        if (videoConfig.videoId) {
            const videoAsset = document.querySelector(`#${videoConfig.videoId}`);
            if (videoAsset) {
                videoAsset.pause();
                videoAsset.currentTime = 0;
            }
        }
        
        isVideoPlaying = false;
        if (btnPlayPause) {
            btnPlayPause.innerHTML = '<i class="fas fa-play"></i><span>Reproducir</span>';
            btnPlayPause.classList.remove('playing');
        }
        
        showNotification("⏹️ Video detenido");
    }

    // ===== ANIMACIÓN (FUNCIONALIDAD COMPLETA) =====
    if (animationBtn) {
        animationBtn.addEventListener('click', function() {
            if (currentCountry) {
                if (!isAnimating) {
                    startRandomAnimation();
                } else {
                    stopUniversalAnimation();
                }
            } else {
                showNotification("Primero detecta una bandera");
            }
        });
    }

    function startRandomAnimation() {
        if (!currentCountry) {
            showNotification("No se puede iniciar la animación");
            return;
        }

        const elements = document.querySelectorAll(`.${countryTargets[currentCountry].class}`);
        
        if (elements.length > 0) {
            stopUniversalAnimation();
            
            const animationTypes = ['crazySpin', 'gentleFloat', 'bouncyDance'];
            const selectedAnimations = getRandomAnimations(animationTypes, 2);
            
            elements.forEach((element, elementIndex) => {
                selectedAnimations.forEach((anim, index) => {
                    element.setAttribute(`animation__${anim.type}${elementIndex}_${index}`, anim.config);
                });
            });
            
            isAnimating = true;
            animationBtn.innerHTML = '<i class="fas fa-stop"></i><span>Detener Animación</span>';
            animationBtn.style.background = 'linear-gradient(to bottom, #FF4081, #F50057)';
            
            showNotification(`¡Animación activada para ${data[currentCountry]?.titulo || currentCountry}!`);
        }
    }

    function getRandomAnimations(types, count) {
        const shuffled = [...types].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, count);
        
        const animationConfigs = {
            crazySpin: {
                property: 'rotation',
                to: '0 360 0',
                dur: 2000,
                loop: true,
                easing: 'linear'
            },
            gentleFloat: {
                property: 'position',
                from: '0 0 0',
                to: '0 0.3 0',
                dur: 1500,
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutSine'
            },
            bouncyDance: {
                property: 'position',
                from: '0 0 0',
                to: '0.2 0 0',
                dur: 1000,
                direction: 'alternate',
                loop: true,
                easing: 'easeInOutBack'
            }
        };
        
        return selected.map(type => ({
            type: type,
            config: animationConfigs[type]
        }));
    }

    function stopUniversalAnimation() {
        if (!currentCountry) return;

        const elements = document.querySelectorAll(`.${countryTargets[currentCountry].class}`);
        
        elements.forEach(element => {
            const animationTypes = ['animation__crazySpin', 'animation__gentleFloat', 'animation__bouncyDance'];
            
            animationTypes.forEach(animType => {
                for (let i = 0; i < 5; i++) {
                    for (let j = 0; j < 5; j++) {
                        element.removeAttribute(`${animType}${i}_${j}`);
                    }
                }
            });
            
            element.setAttribute('position', '0 0 0');
            element.setAttribute('rotation', '0 0 0');
        });
        
        isAnimating = false;
        animationBtn.innerHTML = '<i class="fas fa-play-circle"></i><span>Animación</span>';
        animationBtn.style.background = 'linear-gradient(to bottom, #9C27B0, #7B1FA2)';
        showNotification("Animación detenida");
    }

// ===== TRIVIA (FUNCIONALIDAD COMPLETA) =====
if (triviaBtn) {
    triviaBtn.addEventListener('click', function() {
        if (currentCountry) {
            startDynamicTrivia();
        } else {
            showNotification("Primero detecta una bandera");
        }
    });
}

function startDynamicTrivia() {
    if (!currentCountry || !data[currentCountry] || !data[currentCountry].trivia) {
        showNotification("No hay trivia disponible para esta bandera");
        return;
    }

    const triviaData = data[currentCountry].trivia;
    
    // Verificar que hay preguntas disponibles
    if (!Array.isArray(triviaData) || triviaData.length === 0) {
        showNotification("No hay preguntas configuradas para esta bandera");
        return;
    }

    // Inicializar sistema de preguntas
    currentTriviaQuestions = triviaData;
    usedQuestionIndices = [];
    currentQuestionIndex = -1;
    triviaScore = 0;
    totalTriviaQuestions = Math.min(5, currentTriviaQuestions.length);
    
    // Mostrar primera pregunta
    showNextTriviaQuestion();
    
    triviaActive = true;
    
    if (triviaPanel) triviaPanel.classList.remove('hidden');
    
    const overlay = document.createElement('div');
    overlay.className = 'overlay';
    overlay.style.display = 'block';
    overlay.id = 'trivia-overlay';
    document.body.appendChild(overlay);
    
    if (triviaFeedback) {
        triviaFeedback.classList.add('hidden');
        triviaFeedback.classList.remove('feedback-correct', 'feedback-incorrect');
    }
    
    showNotification(`🎯 Trivia de ${data[currentCountry].titulo} iniciada - ${totalTriviaQuestions} preguntas`);
}

function showNextTriviaQuestion() {
    // Si ya se mostraron todas las preguntas, terminar trivia
    if (usedQuestionIndices.length >= totalTriviaQuestions) {
        endTrivia();
        return;
    }

    // Seleccionar pregunta aleatoria que no se haya usado
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * currentTriviaQuestions.length);
    } while (usedQuestionIndices.includes(randomIndex));
    
    usedQuestionIndices.push(randomIndex);
    currentQuestionIndex = randomIndex;
    
    const currentQuestion = currentTriviaQuestions[randomIndex];
    
    // Actualizar interfaz
    if (triviaQuestion) triviaQuestion.textContent = currentQuestion.pregunta;
    
    if (triviaOptions && triviaOptions.length > 0) {
        triviaOptions.forEach((option, index) => {
            if (currentQuestion.opciones[index]) {
                const optionData = currentQuestion.opciones[index];
                option.querySelector('.option-text').textContent = optionData.texto;
                option.setAttribute('data-correct', optionData.correcta);
                option.classList.remove('correct', 'incorrect');
                option.disabled = false;
            }
        });
    }
    
    // Actualizar contador de preguntas
    updateTriviaProgress();
    
    // Ocultar feedback
    if (triviaFeedback) {
        triviaFeedback.classList.add('hidden');
    }
}

function updateTriviaProgress() {
    const progressElement = document.getElementById('trivia-progress');
    if (progressElement) {
        progressElement.textContent = `Pregunta ${usedQuestionIndices.length} de ${totalTriviaQuestions} - Puntuación: ${triviaScore}`;
    }
}

function endTrivia() {
    const finalScore = `¡Trivia completada! Puntuación final: ${triviaScore}/${totalTriviaQuestions}`;
    showNotification(finalScore);
    
    // Mostrar resultado final
    if (triviaFeedback) {
        triviaFeedback.classList.remove('hidden');
        
        const percentage = (triviaScore / totalTriviaQuestions) * 100;
        let message = '';
        
        if (percentage >= 80) {
            message = `¡Excelente! ${finalScore} 🎉`;
            triviaFeedback.classList.add('feedback-correct');
            triviaFeedback.classList.remove('feedback-incorrect');
        } else if (percentage >= 60) {
            message = `¡Buen trabajo! ${finalScore} 👍`;
            triviaFeedback.classList.add('feedback-correct');
            triviaFeedback.classList.remove('feedback-incorrect');
        } else {
            message = `${finalScore} - Sigue practicando 💪`;
            triviaFeedback.classList.add('feedback-incorrect');
            triviaFeedback.classList.remove('feedback-correct');
        }
        
        if (feedbackText) feedbackText.textContent = message;
        
        const nextBtn = document.getElementById('trivia-next');
        if (nextBtn) {
            nextBtn.textContent = 'Cerrar Trivia';
            nextBtn.onclick = closeTrivia;
        }
    }
    
    triviaActive = false;
}

// Event listener para las opciones de trivia (ESTA PARTE FALTABA)
if (triviaOptions && triviaOptions.length > 0) {
    triviaOptions.forEach(option => {
        option.addEventListener('click', function() {
            if (!triviaActive) return;
            
            const isCorrect = this.getAttribute('data-correct') === 'true';

            // Deshabilitar todas las opciones
            triviaOptions.forEach(opt => {
                opt.disabled = true;
            });
            
            // Mostrar respuestas correctas/incorrectas
            triviaOptions.forEach(opt => {
                if (opt.getAttribute('data-correct') === 'true') {
                    opt.classList.add('correct');
                } else {
                    opt.classList.add('incorrect');
                }
            });
            
            // Actualizar puntuación
            if (isCorrect) {
                triviaScore++;
            }
            
            // Mostrar feedback
            if (triviaFeedback) {
                triviaFeedback.classList.remove('hidden');
                
                if (isCorrect) {
                    if (feedbackText) feedbackText.textContent = "¡Correcto! 🎉";
                    triviaFeedback.classList.add('feedback-correct');
                    triviaFeedback.classList.remove('feedback-incorrect');
                } else {
                    if (feedbackText) feedbackText.textContent = "Incorrecto. Sigue intentando 💪";
                    triviaFeedback.classList.add('feedback-incorrect');
                    triviaFeedback.classList.remove('feedback-correct');
                }
            }
            
            // Preparar botón para siguiente pregunta
            const nextBtn = document.getElementById('trivia-next');
            if (nextBtn) {
                nextBtn.textContent = 'Siguiente Pregunta';
                nextBtn.onclick = showNextTriviaQuestion;
            }
            
            // Actualizar progreso
            updateTriviaProgress();
        });
    });
}

// Event listener para el botón "Continuar
const triviaNextBtn = document.getElementById('trivia-next');
if (triviaNextBtn) {
    triviaNextBtn.onclick = showNextTriviaQuestion;
}

// Cerrar trivia 
if (triviaClose) {
    triviaClose.addEventListener('click', function() {
        closeTrivia();
    });
}

// Cerrar trivia haciendo clic fuera del panel
document.addEventListener('click', function(event) {
    if (event.target.id === 'trivia-overlay') {
        closeTrivia();
    }
});

function closeTrivia() {
    if (triviaPanel) triviaPanel.classList.add('hidden');
    
    const overlay = document.getElementById('trivia-overlay');
    if (overlay) {
        overlay.remove();
    }
    
    // Reiniciar variables de trivia
    triviaActive = false;
    currentTriviaQuestions = [];
    usedQuestionIndices = [];
    currentQuestionIndex = -1;
    triviaScore = 0;
    totalTriviaQuestions = 0;
    
    // Restaurar botón "Siguiente Pregunta"
    const nextBtn = document.getElementById('trivia-next');
    if (nextBtn) {
        nextBtn.textContent = 'Siguiente Pregunta';
        nextBtn.onclick = showNextTriviaQuestion;
    }
    
    showNotification("Trivia cerrada");
}

    // ===== ESTADÍSTICAS (FUNCIONALIDAD COMPLETA) =====
    if (statsBtn) {
        statsBtn.addEventListener('click', function() {
            if (currentCountry) {
                toggleScoreboard();
            } else {
                showNotification("Primero detecta una bandera");
            }
        });
    }

    function toggleScoreboard() {
        if (!scoreboardVisible) {
            showScoreboard();
        } else {
            hideScoreboard();
        }
    }

    function showScoreboard() {
        scoreboardVisible = true;
        
        if (scoreboardPanel) scoreboardPanel.classList.remove('hidden');
        
        const overlay = document.createElement('div');
        overlay.className = 'overlay';
        overlay.style.display = 'block';
        overlay.id = 'scoreboard-overlay';
        document.body.appendChild(overlay);
        
        startMatchTimer();
        
        if (statsBtn) {
            statsBtn.innerHTML = '<i class="fas fa-chart-bar"></i><span>Ocultar Estadísticas</span>';
            statsBtn.style.background = 'linear-gradient(to bottom, #FF9800, #F57C00)';
        }
        
        showNotification("⚽ Marcador activado");
    }

    function hideScoreboard() {
        scoreboardVisible = false;
        
        if (scoreboardPanel) scoreboardPanel.classList.add('hidden');
        
        const overlay = document.getElementById('scoreboard-overlay');
        if (overlay) {
            overlay.remove();
        }
        
        stopMatchTimer();
        
        if (statsBtn) {
            statsBtn.innerHTML = '<i class="fas fa-chart-bar"></i><span>Estadísticas</span>';
            statsBtn.style.background = 'linear-gradient(to bottom, #FF5722, #E64A19)';
        }
        
        showNotification("Marcador ocultado");
    }

    function startMatchTimer() {
        if (matchTimer) clearInterval(matchTimer);
        
        matchTimer = setInterval(function() {
            matchSeconds++;
            const minutes = Math.floor(matchSeconds / 60);
            const seconds = matchSeconds % 60;
            if (matchTime) {
                matchTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            }
        }, 1000);
    }

    function stopMatchTimer() {
        if (matchTimer) {
            clearInterval(matchTimer);
            matchTimer = null;
        }
    }

    // Botones de goles
    if (addHomeGoal) {
        addHomeGoal.addEventListener('click', function() {
            homeGoals++;
            if (homeScore) homeScore.textContent = homeGoals;
            homeScore.classList.add('goal-scored');
            showNotification("🎉 ¡Gol Local!");
            setTimeout(() => homeScore.classList.remove('goal-scored'), 500);
            updateStats();
        });
    }

    if (addAwayGoal) {
        addAwayGoal.addEventListener('click', function() {
            awayGoals++;
            if (awayScore) awayScore.textContent = awayGoals;
            awayScore.classList.add('goal-scored');
            showNotification("😥 Gol del rival");
            setTimeout(() => awayScore.classList.remove('goal-scored'), 500);
            updateStats();
        });
    }

    function updateStats() {
        const totalGoals = homeGoals + awayGoals;
        const homePossession = 60 + Math.floor(Math.random() * 10);
        const awayPossession = 100 - homePossession;
        
        if (possession) possession.textContent = `${homePossession}% - ${awayPossession}%`;
        if (shots) shots.textContent = `${homeGoals + 5} - ${awayGoals + 2}`;
        if (fouls) fouls.textContent = `${8 + homeGoals} - ${10 + awayGoals}`;
    }

    // Cerrar Scoreboard
    if (closeScoreboard) {
        closeScoreboard.addEventListener('click', hideScoreboard);
    }

    document.addEventListener('click', function(event) {
        if (event.target.id === 'scoreboard-overlay') {
            hideScoreboard();
        }
    });

    // Inicializar estadísticas
    updateStats();

    // ===== INICIALIZACIÓN DE FILTROS DE VIDEO =====
    function initializeVideoFilters() {
        console.log("🎨 Inicializando sistema de filtros de video...");
        
        filterButtons = document.querySelectorAll('.filter-btn');
        
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const filterType = this.getAttribute('data-filter');
                applyVideoFilter(filterType);
            });
        });
        
        console.log(`✅ ${filterButtons.length} botones de filtro inicializados`);
    }

function applyVideoFilter(filterType) {
    console.log(`🎨 Aplicando filtro: ${filterType} a videos de ${currentCountry}`);
    
    if (!currentCountry) {
        showNotification("Primero detecta una bandera con video");
        return;
    }
    
    filterButtons.forEach(btn => {
        btn.classList.remove('active');
    });
    
    const activeBtn = document.querySelector(`.filter-btn[data-filter="${filterType}"]`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    const videoConfig = countryTargets[currentCountry];
    if (videoConfig) {
        // Buscar elementos de video específicos
        const videoElements = [];
        videoConfig.indices.forEach(index => {
            const videoElementId = `video-${currentCountry}-${index}`;
            const videoElement = document.getElementById(videoElementId);
            if (videoElement) {
                videoElements.push(videoElement);
            }
        });
        
        console.log(`🎨 Aplicando filtro a ${videoElements.length} videos`);
        
        videoElements.forEach(videoElement => {
            // Aplicar filtro usando materiales de A-Frame
            applyAFrameColorFilter(videoElement, filterType);
        });
        
        currentVideoFilter = filterType;
        
        const filterNames = {
            'blue': '🔵 Azul',
            'yellow': '🟡 Amarillo', 
            'pink': '💖 Rosa',
            'sepia': '🟤 Sepia',
            'none': '⚪ Normal'
        };
        
        showNotification(`🎨 Filtro aplicado: ${filterNames[filterType]}`);
        
    } else {
        showNotification("No hay videos activos para aplicar filtros");
    }
    
    closeVideoSubmenu();
}

// ===== FUNCIÓN PARA APLICAR FILTROS DE COLOR EN A-FRAME =====
function applyAFrameColorFilter(videoElement, filterType) {
    try {
        // Configuraciones de color para diferentes filtros
        const filterConfigs = {
            'none': {
                color: '#FFFFFF',
                opacity: 1.0
            },
            'blue': {
                color: '#4A90E2', // Azul
                opacity: 0.8
            },
            'yellow': {
                color: '#FFD700', // Amarillo
                opacity: 0.7
            },
            'pink': {
                color: '#FF69B4', // Rosa
                opacity: 0.7
            },
            'sepia': {
                color: '#704214', // Sepia
                opacity: 0.6
            }
        };
        
        const config = filterConfigs[filterType] || filterConfigs.none;
        
        // Aplicar el color como overlay
        videoElement.setAttribute('material', {
            shader: 'flat',
            color: config.color,
            opacity: config.opacity,
            transparent: true,
            src: `#${countryTargets[currentCountry].videoId}`
        });
        
        console.log(`✅ Filtro de color aplicado: ${filterType} a ${videoElement.id}`);
        
    } catch (error) {
        console.error("❌ Error aplicando filtro de color:", error);
    }
}

    // ===== CONTROLADORES DE BOTONES =====
    if (startBtn) {
        startBtn.addEventListener('click', function() {
            const mindarSystem = scene.systems["mindar-image-system"];
            if (mindarSystem && !mindarSystem.active) {
                mindarSystem.start();
                isScannerActive = true;
                showNotification("Escáner iniciado. Buscando banderas...");
                updateStatus();
                if (secondaryControls) secondaryControls.style.display = 'grid';
                hideWelcomeElements();
            }
        });
    }

    if (stopBtn) {
        stopBtn.addEventListener('click', function() {
            console.log("🛑 Botón STOP presionado");
            
            const mindarSystem = scene.systems["mindar-image-system"];
            if (mindarSystem) {
                mindarSystem.stop();
            }
            
            stopAllVideos();
            hideAllARContent();
            forceStopCamera();
            
            isScannerActive = false;
            currentCountry = null;
            
            updateStatus();
            hideCountryInfo();
            
            if (secondaryControls) secondaryControls.style.display = 'none';
            showWelcomeElements();
            
            showNotification("🔴 Escáner detenido. Cámara liberada.");
        });
    }

    // Funciones auxiliares para detener
    function stopAllVideos() {
        Object.keys(countryTargets).forEach(country => {
            const videoConfig = countryTargets[country];
            if (videoConfig && videoConfig.videoId) {
                const videoAsset = document.querySelector(`#${videoConfig.videoId}`);
                if (videoAsset) {
                    videoAsset.pause();
                    videoAsset.currentTime = 0;
                }
                
                const videoElements = document.querySelectorAll(`.${videoConfig.class}[id^="video-"]`);
                videoElements.forEach(element => {
                    element.setAttribute('visible', 'false');
                });
            }
        });
        
        isVideoPlaying = false;
        if (btnPlayPause) {
            btnPlayPause.innerHTML = '<i class="fas fa-play"></i><span>Reproducir</span>';
            btnPlayPause.classList.remove('playing');
        }
    }

    function hideAllARContent() {
        Object.keys(countryTargets).forEach(country => {
            hideCountryContent(country);
        });
        
        if (isAnimating) {
            stopUniversalAnimation();
        }
    }

    function forceStopCamera() {
        const renderer = scene.renderer;
        if (renderer && renderer.xr && renderer.xr.isPresenting) {
            try {
                renderer.xr.getSession().end();
            } catch (error) {
                console.log("ℹ️ No había sesión XR activa");
            }
        }
        
        scene.pause();
        setTimeout(() => {
            scene.play();
        }, 100);
    }

    // ===== CONTROL DE VIDEO PLAY/PAUSE =====
    if (btnPlayPause) {
        btnPlayPause.addEventListener('click', function(event) {
            event.stopPropagation();
            
            if (!currentCountry) {
                showNotification("Primero detecta una bandera");
                return;
            }

            if (isVideoPlaying) {
                pauseCurrentVideo();
            } else {
                playCurrentVideo();
            }
        });
    }

    // ===== SUBMENÚ DE VIDEO =====
    if (btnVideoFilters) {
        btnVideoFilters.addEventListener('click', function(event) {
            event.stopPropagation();
            toggleVideoSubmenu();
        });
    }

    if (btnStopVideo) {
        btnStopVideo.addEventListener('click', function(event) {
            event.stopPropagation();
            stopCurrentVideo();
            closeVideoSubmenu();
        });
    }

    function toggleVideoSubmenu() {
        if (isSubmenuOpen) {
            closeVideoSubmenu();
        } else {
            openVideoSubmenu();
        }
    }

    function openVideoSubmenu() {
        if (videoSubmenu) {
            videoSubmenu.classList.remove('hidden');
            btnVideoFilters.classList.add('active');
            isSubmenuOpen = true;
            
            setTimeout(() => {
                document.addEventListener('click', closeVideoSubmenuOnClickOutside);
            }, 10);
        }
    }

    function closeVideoSubmenu() {
        if (videoSubmenu) {
            videoSubmenu.classList.add('hidden');
            btnVideoFilters.classList.remove('active');
            isSubmenuOpen = false;
            document.removeEventListener('click', closeVideoSubmenuOnClickOutside);
        }
    }

    function closeVideoSubmenuOnClickOutside(event) {
        if (!event.target.closest('.video-controls')) {
            closeVideoSubmenu();
        }
    }

    // Cambiar Vista
    if (changeViewBtn) {
        changeViewBtn.addEventListener('click', function() {
            if (currentCountry) {
                const elements = document.querySelectorAll(`.${countryTargets[currentCountry].class}`);
                if (elements.length > 0) {
                    const element = elements[0];
                    const currentScale = element.getAttribute('scale');
                    const newScale = currentScale.x === 0.4 ? '0.2 0.2 0.2' : '0.4 0.4 0.4';
                    elements.forEach(el => {
                        el.setAttribute('scale', newScale);
                    });
                    showNotification(`Escala del modelo cambiada`);
                }
            } else {
                showNotification("Primero detecta una bandera");
            }
        });
    }

    // ===== BARRA LATERAL DE AYUDA =====
    if (helpBtn) {
        helpBtn.addEventListener('click', openHelpSidebar);
    }

    function openHelpSidebar() {
        if (helpSidebar) {
            helpSidebar.classList.add('active');
            if (sidebarOverlay) sidebarOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
            showNotification("Centro de ayuda abierto");
        }
    }

    function closeHelpSidebar() {
        if (helpSidebar) {
            helpSidebar.classList.remove('active');
            if (sidebarOverlay) sidebarOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (closeHelp) {
        closeHelp.addEventListener('click', closeHelpSidebar);
    }

    if (sidebarOverlay) {
        sidebarOverlay.addEventListener('click', closeHelpSidebar);
    }

    // Video Introductorio
    if (introVideoBtn) {
        introVideoBtn.addEventListener('click', playIntroVideo);
    }

    function playIntroVideo() {
        closeHelpSidebar();
        
        const videoContainer = document.createElement('div');
        videoContainer.className = 'intro-video-container';
        videoContainer.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: rgba(0, 0, 0, 0.95);
            border-radius: 15px;
            padding: 20px;
            z-index: 10002;
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.8);
            border: 2px solid #63F2CA;
            max-width: 90%;
            max-height: 90%;
        `;
        
        const video = document.createElement('video');
        video.src = './video/videointro.mp4';
        video.controls = true;
        video.autoplay = true;
        video.style.cssText = `
            width: 100%;
            max-width: 800px;
            border-radius: 10px;
            outline: none;
        `;

            // Agregar atributos de compatibilidad
    video.setAttribute('playsinline', 'true');
    video.setAttribute('webkit-playsinline', 'true');
    video.setAttribute('muted', 'true'); // Importante para autoplay en cel
        
        const closeBtn = document.createElement('button');
        closeBtn.innerHTML = '<i class="fas fa-times"></i>';
        closeBtn.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            background: rgba(255, 255, 255, 0.1);
            border: none;
            color: white;
            width: 35px;
            height: 35px;
            border-radius: 50%;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 10003;
        `;
        
        closeBtn.addEventListener('click', function() {
            document.body.removeChild(videoContainer);
            document.body.removeChild(overlay);
            video.pause();
        });
        
        const overlay = document.createElement('div');
        overlay.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.8);
            z-index: 10001;
        `;
        
        overlay.addEventListener('click', function() {
            document.body.removeChild(videoContainer);
            document.body.removeChild(overlay);
            video.pause();
        });
        
        videoContainer.appendChild(closeBtn);
        videoContainer.appendChild(video);
        document.body.appendChild(overlay);
        document.body.appendChild(videoContainer);
        
        showNotification("🎬 Reproduciendo video introductorio");
        
        video.onended = function() {
            setTimeout(() => {
                if (document.body.contains(videoContainer)) {
                    document.body.removeChild(videoContainer);
                    document.body.removeChild(overlay);
                }
            }, 2000);
        };
    }

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeHelpSidebar();
            
            const videoContainer = document.querySelector('.intro-video-container');
            if (videoContainer) {
                document.body.removeChild(videoContainer);
                const overlay = document.querySelector('.sidebar-overlay.active');
                if (overlay) {
                    document.body.removeChild(overlay);
                }
            }
        }
    });

    // ===== FUNCIONES DE UTILIDAD =====
    function updateStatus() {
        if (!statusIndicator || !statusText) return;
        
        if (isScannerActive) {
            statusIndicator.classList.add('status-active');
            statusText.textContent = "Escáner activo - Detectando banderas";
        } else {
            statusIndicator.classList.remove('status-active');
            statusText.textContent = "Escáner inactivo";
        }
    }
    
    function hideWelcomeElements() {
        if (headerTitle) headerTitle.classList.add('hidden');
        if (headerSubtitle) headerSubtitle.classList.add('hidden');
        if (instructions) instructions.classList.add('hidden');
    }

    function showWelcomeElements() {
        if (headerTitle) headerTitle.classList.remove('hidden');
        if (headerSubtitle) headerSubtitle.classList.remove('hidden');
        if (instructions) instructions.classList.remove('hidden');
    }
    
    function showNotification(message) {
        const existingNotification = document.querySelector('.custom-notification');
        if (existingNotification) {
            document.body.removeChild(existingNotification);
        }
        
        const notification = document.createElement('div');
        notification.className = 'custom-notification';
        notification.style.cssText = `
            position: fixed;
            bottom: 120px;
            left: 50%;
            transform: translateX(-50%);
            background: rgba(0, 0, 0, 0.9);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            z-index: 10000;
            transition: all 0.5s ease;
            font-weight: 500;
            box-shadow: 0 5px 15px rgba(0,0,0,0.3);
        `;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.opacity = '1';
        }, 10);
        
        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 500);
        }, 3000);
    }

    // ===== INICIALIZACIÓN =====
    scene.addEventListener('loaded', function() {
        console.log("🎬 Escena A-Frame cargada");
        setupTargetEvents();
        updateStatus();
        showNotification("Sistema AR listo. La cámara está activa.");
        if (secondaryControls) secondaryControls.style.display = 'flex';
        hideWelcomeElements();
        
        // Inicializar filtros de video
        setTimeout(() => {
            initializeVideoFilters();
        }, 1000);
    });

    // Cerrar Info Panel
    if (closeInfo) {
        closeInfo.addEventListener('click', hideCountryInfo);
    }

    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('overlay')) {
            hideCountryInfo();
        }
    });

    console.log("✅ Sistema AR configurado correctamente para:", currentPage);
});