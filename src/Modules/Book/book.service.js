import { BookModel } from "../../DB/Models/index.js";

export const postOne = async (data) => {
  const result = await BookModel.insertOne(data);
  return result;
};

export const postBulk = async (data) => {
  const result = await BookModel.insertMany(data);
  return result;
};

export const updateBook = async (data) => {
  const { title, year } = data;

  if (!title) {
    throw new Error("Title is required to update the book");
  }

  const result = await BookModel.updateOne(
    { title: title },
    { $set: { year } },
  );

  if (result.modifiedCount === 0) {
    throw new Error(`Couldn't Update`, { cause: { status: 403 } });
  }

  return result;
};

export const getBook = async (data) => {
  const result = await BookModel.findOne({
    title: data,
  });

  if (!result) {
    throw new Error(`Couldn't Find this Book`, { cause: { status: 404 } });
  }

  return result;
};

export const getAllBook = async (data) => {
  const { from, to } = data;

  if (!from || !to) {
    throw new Error(`Please Select Appropriate Data`, {
      cause: { status: 403 },
    });
  }

  const firstYear = Number(from);
  const lastYear = Number(to);

  if (isNaN(firstYear) || isNaN(lastYear)) {
    throw new Error(`Please Select Appropriate Data`, {
      cause: { status: 403 },
    });
  }

  const result = await BookModel.find({
    year: {
        $gte: firstYear,
        $lte: lastYear
    },
  }).toArray()

  if (result.length === 0) {
    throw new Error(`Couldn't Find this Book`, { cause: { status: 404 } });
  }

  return result;
};
