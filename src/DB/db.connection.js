import { MongoClient } from "mongodb";
import {DB_NAME, DB_URI} from '../../config/config.service.js'

const client = new MongoClient(DB_URI, {serverSelectionTimeoutMS: 35000})

export const db = client.db(DB_NAME)

export const authenticateDB = async () => {
  try {
    await client.connect();
    console.log(`Connected to database Successfully`);
  } catch (error) {
    console.log(`Failed To Connect To database`);
  }
};