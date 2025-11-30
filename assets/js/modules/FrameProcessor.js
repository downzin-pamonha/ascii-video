const ASCII_CHARS = ' .:-=+*#%@';

export class FrameProcessor {
    constructor() {
        this.workers = [];
        this.initWorkers();
    }

    initWorkers() {
        const workerCount = navigator.hardwareConcurrency || 4;

        for (let i = 0; i < workerCount; i++) {
            const worker = new Worker(
                URL.createObjectURL(
                    new Blob(
                        [
                            `
                const ASCII_CHARS = " .:-=+*#%@";
                
                self.addEventListener('message', function(e) {
                    const { data, cols, startY, endY, brightness, contrast, saturation } = e.data;
                    const result = [];
                    const charArray = [];
                    
                    for (let y = startY; y < endY; y++) {
                        let row = '';
                        for (let x = 0; x < cols; x++) {
                            const i = (y * cols + x) * 4;
                            const r = data[i];
                            const g = data[i + 1];
                            const b = data[i + 2];
                            
                            // Processamento otimizado
                            let nr = r * brightness;
                            let ng = g * brightness;
                            let nb = b * brightness;
                            
                            const avg = (nr + ng + nb) * 0.3333333;
                            nr = avg + (nr - avg) * saturation;
                            ng = avg + (ng - avg) * saturation;
                            nb = avg + (nb - avg) * saturation;
                            
                            nr = ((nr - 128) * contrast) + 128;
                            ng = ((ng - 128) * contrast) + 128;
                            nb = ((nb - 128) * contrast) + 128;
                            
                            const fr = Math.max(0, Math.min(255, nr | 0));
                            const fg = Math.max(0, Math.min(255, ng | 0));
                            const fb = Math.max(0, Math.min(255, nb | 0));
                            
                            const lum = (fr + fg + fb) * 0.00130718954;
                            const index = Math.min(ASCII_CHARS.length - 1, 
                                Math.floor(lum * ASCII_CHARS.length));
                            const ch = ASCII_CHARS[index];
                            
                            row += ch;
                            result.push({ r: fr, g: fg, b: fb, ch, x, y, lum });
                        }
                        charArray.push(row);
                    }
                    
                    self.postMessage({ result, charArray, workerId: ${i} });
                });
            `,
                        ],
                        { type: 'application/javascript' }
                    )
                )
            );

            this.workers.push(worker);
        }

        // Atualizar contador de workers na UI
        document.getElementById('workerCount').textContent = workerCount;
    }

    async processFrame(data, cols, rows, brightness, contrast, saturation) {
        return new Promise((resolve) => {
            const results = [];
            let completedWorkers = 0;
            const rowsPerWorker = Math.ceil(rows / this.workers.length);

            this.workers.forEach((worker, index) => {
                const startY = index * rowsPerWorker;
                const endY = Math.min(startY + rowsPerWorker, rows);

                worker.onmessage = (e) => {
                    results.push(e.data);
                    completedWorkers++;

                    if (completedWorkers === this.workers.length) {
                        resolve(this.combineResults(results, rows));
                    }
                };

                worker.postMessage({
                    data,
                    cols,
                    startY,
                    endY,
                    brightness,
                    contrast,
                    saturation,
                });
            });
        });
    }

    combineResults(results, totalRows) {
        results.sort((a, b) => a.workerId - b.workerId);

        const combinedResult = [];
        const combinedChars = [];

        results.forEach((result) => {
            combinedResult.push(...result.result);
            combinedChars.push(...result.charArray);
        });

        return {
            result: combinedResult,
            charArray: combinedChars.slice(0, totalRows),
        };
    }

    destroy() {
        this.workers.forEach((worker) => worker.terminate());
        this.workers = [];
    }
}
