import express from 'express'
import livroController from '../controllers/livroController.js'

const router = express.Router()

router.post('/' , livroController.create)

export default router
