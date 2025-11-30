export class Renderer {
    constructor() {
        this.charWidth = 6;
        this.charHeight = 10;
        this.bufferCanvas = document.createElement('canvas');
        this.bufferCtx = this.bufferCanvas.getContext('2d');
    }

    setupCanvas(cols, rows) {
        const canvas = document.getElementById('asciiCanvas');
        const width = cols * this.charWidth;
        const height = rows * this.charHeight;

        if (canvas.width !== width || canvas.height !== height) {
            canvas.width = this.bufferCanvas.width = width;
            canvas.height = this.bufferCanvas.height = height;
        }

        this.bufferCtx.textBaseline = 'top';
        this.bufferCtx.font = `${this.charHeight}px monospace`;
    }

    render(frameData, cols, rows, bgColorMode, crtMode) {
        this.setupCanvas(cols, rows);

        // Limpar buffer
        if (!bgColorMode) {
            this.bufferCtx.fillStyle = '#000';
            this.bufferCtx.fillRect(0, 0, this.bufferCanvas.width, this.bufferCanvas.height);
        } else {
            this.bufferCtx.clearRect(0, 0, this.bufferCanvas.width, this.bufferCanvas.height);
        }

        // Renderizar no buffer
        this.renderToBuffer(frameData, bgColorMode);

        // Aplicar efeitos pós-processamento
        if (crtMode) {
            this.applyCRTEffect();
        }

        // Copiar buffer para canvas principal
        const ctx = document.getElementById('asciiCanvas').getContext('2d');
        ctx.drawImage(this.bufferCanvas, 0, 0);
    }

    renderToBuffer(frameData, bgColorMode) {
        if (bgColorMode) {
            this.renderWithBackground(frameData);
        } else {
            this.renderWithoutBackground(frameData);
        }
    }

    renderWithBackground(frameData) {
        for (const pixel of frameData) {
            const px = pixel.x * this.charWidth;
            const py = pixel.y * this.charHeight;

            // Fundo colorido
            this.bufferCtx.fillStyle = `rgb(${pixel.r},${pixel.g},${pixel.b})`;
            this.bufferCtx.fillRect(px, py, this.charWidth, this.charHeight);

            // Caractere com cor contrastante
            this.bufferCtx.fillStyle = pixel.lum > 0.6 ? '#000' : '#fff';
            this.bufferCtx.fillText(pixel.ch, px, py);
        }
    }

    renderWithoutBackground(frameData) {
        for (const pixel of frameData) {
            this.bufferCtx.fillStyle = `rgb(${pixel.r},${pixel.g},${pixel.b})`;
            this.bufferCtx.fillText(pixel.ch, pixel.x * this.charWidth, pixel.y * this.charHeight);
        }
    }

    applyCRTEffect() {
        this.bufferCtx.fillStyle = 'rgba(0,0,0,0.04)';
        for (let y = 0; y < this.bufferCanvas.height; y += 3) {
            this.bufferCtx.fillRect(0, y, this.bufferCanvas.width, 1);
        }
    }
}
