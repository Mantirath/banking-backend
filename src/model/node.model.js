const mongoose = require('mongoose');

const nodeSchema = new mongoose.Schema({
title:String,
content:String,
author:String
});
const noteModel = mongoose.model('Note', nodeSchema);

module.exports = noteModel;
