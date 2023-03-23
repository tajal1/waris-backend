import multer from 'multer'
import { PROJ_CONFIG } from '../../config/project.config'

var storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'src/uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname)
    }
})
export const uploadFile = multer({
    storage: storage,
    limits: { fileSize: PROJ_CONFIG.FILE.MAX_FILE_UPLOAD_SIZE * 1000000 }
})
