const express = require('express')
const app = express()
app.use(express.json())

app.get('/', (req: Request, res: Response) => {
    res.send('<h1>test</h1>')
})

app.listen(4567)