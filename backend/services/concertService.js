import Concert from "../models/Concerts.js";
import Band from "../models/Bands.js";

export function getAll(filter) {
  return Concert.find(filter).populate("band");
}

export function getById(id) {
  return Concert.findById(id).populate("band");
}

export function getBandById(id) {
  return Band.findById(id);
}

export function create(data) {
  return Concert.create(data);
}

export function update(id, data) {
  return Concert.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
}

export function remove(id) {
  return Concert.findByIdAndDelete(id);
}
