import { LogsModel } from "../../DB/Models/index.js";

export const addLogs = async (data) => {
    const log = await LogsModel.insertOne(data)
}