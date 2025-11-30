export class Performance {
    constructor() {
        this.targetFPS = 60;
        this.lastFrameTime = 0;
        this.frameCount = 0;
        this.fps = 0;
        this.fpsUpdateInterval = 500; // Atualizar FPS a cada 500ms
        this.lastFpsUpdate = 0;
    }

    setMode(width, bgColor) {
        if (width > 200) {
            this.targetFPS = bgColor ? 30 : 45;
        } else if (width > 150) {
            this.targetFPS = bgColor ? 40 : 50;
        } else {
            this.targetFPS = 60;
        }
        return this.targetFPS;
    }

    shouldRender() {
        const now = performance.now();
        const interval = 1000 / this.targetFPS;

        if (now - this.lastFrameTime < interval) return false;

        this.lastFrameTime = now;
        this.updateFPS(now);
        return true;
    }

    updateFPS(currentTime) {
        this.frameCount++;

        if (currentTime - this.lastFpsUpdate >= this.fpsUpdateInterval) {
            this.fps = Math.round((this.frameCount * 1000) / (currentTime - this.lastFpsUpdate));
            this.frameCount = 0;
            this.lastFpsUpdate = currentTime;

            // Atualizar UI
            const fpsCounter = document.getElementById('fpsCounter');
            if (fpsCounter) {
                fpsCounter.textContent = this.fps;
            }
        }
    }
}
