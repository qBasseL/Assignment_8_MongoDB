import { Router } from "express";
import {postOne, postBulk, updateBook, getBook, getAllBook} from './book.service.js'
const router = Router()

router.post('/insert/one', async (req, res, next) => {
    const result = await postOne(req.body)
    return res.status(201).json({
        Message: "Book Added",
        result
    })
})

router.post('/insert/bulk', async (req, res, next) => {
    const result = await postBulk(req.body)
    return res.status(201).json({
        Message: "Books Added",
        result
    })
})

router.patch('/update', async (req, res, next) => {
    const result = await updateBook(req.body)
    return res.status(200).json({
        Message: "Book Updated",
        result
    })
})

router.get('/', async (req, res, next) => {
    const result = await getBook(req.query.title)
    return res.status(200).json({
        Message: "Your Search",
        result
    })
})

router.get('/date', async (req, res, next) => {
    const result = await getAllBook(req.query)
    return res.status(200).json({
        Message: "Your Search",
        result
    })
})

export default router