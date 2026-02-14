import express from 'express'
import { authenticateDB } from './DB/db.connection.js'
import { PORT } from '../config/config.service.js'
import {bookRouter, logRouter} from './Modules/index.js'

const bootstrap = async () => {
    const app = express()
    app.use(express.json())

    await authenticateDB()


    app.use('/book', bookRouter)
    app.use('/logs', logRouter)

    app.use((error, req, res, next) => {
        const status = error?.cause?.status ?? 500;
        return res.status(status).json({
            Message: error.Message
        })
    })

    app.use('{/*dummy}', (req, res, next) => {
        return res.status(404).json({
            Message: "Invalid Routing"
        })
    })

    app.listen(PORT, () => {
        console.log(`Server Is Running On Port ${PORT}`);
    })

}

export default bootstrap