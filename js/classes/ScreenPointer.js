class ScreenPointer {
    constructor(color = 'rgb(255,0,0)', size=2) {
        this.color = color;
        this.size = size;
    }

    addPaint() {
        window.addEventListener('click', (e) => {
            console.log(e)
        });
    }
}