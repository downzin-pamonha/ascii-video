// Referências DOM centralizadas
export const DOM_ELEMENTS = {
    // Elementos de vídeo e canvas
    video: document.getElementById('video'),
    offscreen: document.getElementById('offscreen'),
    offctx: document.getElementById('offscreen').getContext('2d', { willReadFrequently: true }),
    canvas: document.getElementById('asciiCanvas'),
    ctx: document.getElementById('asciiCanvas').getContext('2d', { alpha: false }),

    // Controles
    widthInput: document.getElementById('widthInput'),
    widthValue: document.getElementById('widthValue'),
    brightnessInput: document.getElementById('brightness'),
    contrastInput: document.getElementById('contrast'),
    saturationInput: document.getElementById('saturation'),
    bgColorModeInput: document.getElementById('bgColorMode'),
    crtModeInput: document.getElementById('crtMode'),

    // Botões
    startBtn: document.getElementById('startBtn'),
    pauseBtn: document.getElementById('pauseBtn'),
    startRecord: document.getElementById('startRecord'),
    stopRecord: document.getElementById('stopRecord'),
    txtDownload: document.getElementById('txtDownload'),

    // Info
    perfInfo: document.getElementById('perfInfo'),
    fileInput: document.getElementById('videoFile'),
};

// Estado da aplicação
export const APP_STATE = {
    isRunning: false,
    mediaRecorder: null,
    recordedChunks: [],
};

// Inicialização de event listeners
export function initEventListeners(app) {
    const { widthInput, fileInput, pauseBtn, startBtn, startRecord, stopRecord, txtDownload } =
        DOM_ELEMENTS;

    // Controle de largura
    widthInput.addEventListener('input', () => {
        DOM_ELEMENTS.widthValue.textContent = widthInput.value;
    });

    // Seleção de arquivo
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const video = DOM_ELEMENTS.video;
        video.src = URL.createObjectURL(file);
        video.load();

        video.addEventListener(
            'loadedmetadata',
            () => {
                txtDownload.disabled = false;
                startRecord.disabled = false;
                startBtn.disabled = false;
            },
            { once: true }
        );
    });

    // Controle de pause/resume
    pauseBtn.addEventListener('click', () => {
        const video = DOM_ELEMENTS.video;
        if (video.paused) {
            video.play();
            pauseBtn.textContent = 'Pause';
            app.performance.lastFrameTime = performance.now();
            app.loop();
        } else {
            video.pause();
            pauseBtn.textContent = 'Resume';
            cancelAnimationFrame(app.rafId);
        }
    });

    // Iniciar processamento
    startBtn.addEventListener('click', async () => {
        const video = DOM_ELEMENTS.video;
        if (!video.src) {
            alert('Selecione um vídeo primeiro.');
            return;
        }

        if (APP_STATE.isRunning) return;

        video.play();
        APP_STATE.isRunning = true;
        pauseBtn.disabled = false;
        startBtn.disabled = true;
        startRecord.disabled = false;

        app.performance.lastFrameTime = performance.now();
        app.loop();
    });

    // Gravação de vídeo
    startRecord.addEventListener('click', () => startRecording(app));
    stopRecord.addEventListener('click', stopRecording);

    // Download de texto
    txtDownload.addEventListener('click', () => {
        const text = '// Use a gravação de vídeo para melhor qualidade';
        const blob = new Blob([text], { type: 'text/plain' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ascii_video_note.txt';
        a.click();
    });

    // Eventos do vídeo
    DOM_ELEMENTS.video.addEventListener('ended', () => {
        APP_STATE.isRunning = false;
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    });
}

// Inicialização do processamento de vídeo
export function initVideoProcessing(app) {
    // Já inicializado no construtor principal
}

// Funções de gravação
function startRecording(app) {
    if (!APP_STATE.isRunning) {
        alert('Inicie a conversão antes de gravar.');
        return;
    }

    const canvas = DOM_ELEMENTS.canvas;
    const canvasStream = canvas.captureStream(app.performance.targetFPS);
    let audioTracks = [];

    try {
        const video = DOM_ELEMENTS.video;
        if (typeof video.captureStream === 'function') {
            const vs = video.captureStream();
            audioTracks = vs.getAudioTracks();
        }
    } catch (err) {
        console.warn('Áudio não disponível');
    }

    const combined = new MediaStream([...canvasStream.getVideoTracks(), ...audioTracks]);

    const mimeType = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : 'video/webm';

    try {
        APP_STATE.recordedChunks = [];
        APP_STATE.mediaRecorder = new MediaRecorder(combined, {
            mimeType,
            videoBitsPerSecond: 2000000,
        });

        APP_STATE.mediaRecorder.ondataavailable = (e) => {
            if (e.data.size > 0) APP_STATE.recordedChunks.push(e.data);
        };

        APP_STATE.mediaRecorder.onstop = () => {
            const blob = new Blob(APP_STATE.recordedChunks, { type: mimeType });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `ascii_video_${Date.now()}.webm`;
            a.click();
            DOM_ELEMENTS.startRecord.disabled = false;
            DOM_ELEMENTS.stopRecord.disabled = true;
        };

        APP_STATE.mediaRecorder.start(1000);
        DOM_ELEMENTS.startRecord.disabled = true;
        DOM_ELEMENTS.stopRecord.disabled = false;
    } catch (err) {
        alert('Erro ao iniciar gravação: ' + err.message);
    }
}

function stopRecording() {
    if (APP_STATE.mediaRecorder?.state === 'recording') {
        APP_STATE.mediaRecorder.stop();
    }
}
