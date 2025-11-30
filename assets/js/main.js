import { FrameProcessor } from './modules/FrameProcessor.js';
import { Renderer } from './modules/Renderer.js';
import { Performance } from './modules/Performance.js';
import {
    DOM_ELEMENTS,
    APP_STATE,
    initEventListeners,
    initVideoProcessing,
} from './utils/helpers.js';

// Inicialização da aplicação
class ASCIIVideoApp {
    constructor() {
        this.frameProcessor = new FrameProcessor();
        this.renderer = new Renderer();
        this.performance = new Performance();
        this.rafId = null;

        this.init();
    }

    init() {
        this.initDOMReferences();
        initEventListeners(this);
        initVideoProcessing(this);
    }

    initDOMReferences() {
        // Referências DOM já estão no helpers.js
        console.log('[✅] App inicializada com sucesso');
    }

    // Loop principal de processamento
    async processVideoFrame() {
        if (!this.performance.shouldRender()) return '';

        const width = parseInt(DOM_ELEMENTS.widthInput.value, 10);
        const brightness = parseFloat(DOM_ELEMENTS.brightnessInput.value);
        const contrast = parseFloat(DOM_ELEMENTS.contrastInput.value);
        const saturation = parseFloat(DOM_ELEMENTS.saturationInput.value);
        const bgColorMode = DOM_ELEMENTS.bgColorModeInput.checked;
        const crtMode = DOM_ELEMENTS.crtModeInput.checked;

        // Configurar FPS dinâmico
        this.performance.setMode(width, bgColorMode);

        const video = DOM_ELEMENTS.video;
        const videoW = video.videoWidth;
        const videoH = video.videoHeight;
        const cols = width;
        const rows = Math.max(
            2,
            Math.floor(
                videoH * (width / videoW) * (this.renderer.charWidth / this.renderer.charHeight)
            )
        );

        // Configurar canvas offscreen
        const offscreen = DOM_ELEMENTS.offscreen;
        const offctx = DOM_ELEMENTS.offctx;

        if (offscreen.width !== cols || offscreen.height !== rows) {
            offscreen.width = cols;
            offscreen.height = rows;
        }

        // Capturar frame com filtros
        offctx.filter = `brightness(${brightness}) contrast(${contrast}) saturate(${saturation})`;
        offctx.drawImage(video, 0, 0, cols, rows);

        const imageData = offctx.getImageData(0, 0, cols, rows);

        // Processar frame em paralelo
        const { result, charArray } = await this.frameProcessor.processFrame(
            imageData.data,
            cols,
            rows,
            brightness,
            contrast,
            saturation
        );

        // Renderizar
        this.renderer.render(result, cols, rows, bgColorMode, crtMode);

        return charArray.join('\n') + '\n\n';
    }

    // Loop de animação
    async loop() {
        const video = DOM_ELEMENTS.video;

        if (video.paused || video.ended) {
            APP_STATE.isRunning = false;
            DOM_ELEMENTS.startBtn.disabled = false;
            DOM_ELEMENTS.pauseBtn.disabled = true;
            return;
        }

        await this.processVideoFrame();
        this.rafId = requestAnimationFrame(() => this.loop());
    }

    // Cleanup
    destroy() {
        if (this.rafId) {
            cancelAnimationFrame(this.rafId);
        }
        this.frameProcessor.destroy();
    }
}

// Inicializar aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.asciiVideoApp = new ASCIIVideoApp();
});

// Cleanup global
window.addEventListener('beforeunload', () => {
    if (window.asciiVideoApp) {
        window.asciiVideoApp.destroy();
    }
});
