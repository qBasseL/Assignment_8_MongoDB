import { Router } from "express";
import { addLogs } from "./log.service.js";
const router = Router()

router.post('/add', async (req, res, next) => {
    const result = await addLogs(req.body)
    return res.status(201).json({
        Message: "Log Added",
        result
    })
})

export default router