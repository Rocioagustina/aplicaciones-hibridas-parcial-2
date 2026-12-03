import Band from "../models/Bands.js";
import Concert from "../models/Concerts.js";

export function getAll(filter) {
  return Band.find(filter).sort({ name: 1 });
}

export function getById(id) {
  return Band.findById(id);
}

export function create(data) {
  return Band.create(data);
}

export function update(id, data) {
  return Band.findByIdAndUpdate(id, data, {
    returnDocument: "after",
    runValidators: true,
  });
}

export function getConcerts(filter) {
  return Concert.find(filter).sort({ date: 1 }).populate("band");
}

export function deleteBand(id) {
  return Band.findByIdAndDelete(id);
}
