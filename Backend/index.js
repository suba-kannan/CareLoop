import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import connectDB from './config/database.js'

dotenv.config()
connectDB()

import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

import authRoutes from './route/authRoute.js'
import patientRoutes from './route/patientRoute.js'
import doctorRoutes from './route/doctorRoute.js'
import adminRoutes from './route/adminRoute.js'

app.use('/api/auth', authRoutes)
app.use('/api/patient', patientRoutes)
app.use('/api/doctor', doctorRoutes)
app.use('/api/admin', adminRoutes)

const PORT = process.env.PORT || 5000

app.listen(PORT,()=>{
    console.log(`Server connected successfully http://localhost:${PORT}`)
    
})

