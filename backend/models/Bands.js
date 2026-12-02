import mongoose from "mongoose";

const bandSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim: true,
        minlength: 2,
        maxlength: 128
    },
    genre: {
        type: String,
        required: [true, 'El género es obligatorio'],
        lowercase: true,
        enum: ['rock', 'pop', 'cumbia', 'trap', 'folklore', 'electronica', 'otro']
    },
    country: {
        type: String,
        required: [true, 'El país es obligatorio'],
        trim: true
    },
    active: {
        type: Boolean,
        default: true
    },
})

const Band = mongoose.model('band', bandSchema);
export default Band;