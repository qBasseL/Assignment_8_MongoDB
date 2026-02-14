import { bsonType } from "bson";
import { db } from "../db.connection.js";

export const BookModel = await db.createCollection('Books', {
    validator: {
        $jsonSchema: {
            bsonType: 'object',
            required: ['title'],
            properties: {
                title: {
                    bsonType:'string',
                    minLength: 1,
                    description: 'Title must be a non-empty string'
                }
            }
        }
    }
})