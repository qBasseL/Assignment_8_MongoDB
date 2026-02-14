import {resolve} from 'node:path'
import { config } from 'dotenv'

const NODE_ENV = process.env.NODE_ENV

const envPath = {
    development: '.env.development',
    production: '.env.production'
}

console.log({NODE_ENV, path: envPath[NODE_ENV]});
config({path: resolve(`./config/${envPath[NODE_ENV]}`)})

export const PORT = process.env.PORT
export const DB_NAME = process.env.DB_NAME
export const DB_URI = process.env.DB_URI    