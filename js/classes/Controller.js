class Controller {
    constructor() {
        this.inputs = new Set();
        window.addEventListener('keydown', (e) => {
            const key = e.key.toLowerCase();
            if (!this.inputs.has(key)) {
                this.inputs.add(key);
            }
        });

        window.addEventListener('keyup', (e) => {
            const key = e.key.toLowerCase();
            this.inputs.delete(key);
        });
    }


    getInputs() {
        const inputs = this.inputs;
        return inputs;
    }
}