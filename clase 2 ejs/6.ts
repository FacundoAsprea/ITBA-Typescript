class Rectange {
    constructor(width, height) {
        this.width =  width
        this.height = height
    }

    width: number
    height: number

    get Area() {
        return this.width * this.height
    }
}

const myRectangle = new Rectange(10, 2)

console.log(myRectangle.Area)