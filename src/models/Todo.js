const {Schema,model} = require("mongoose")

const todoSchema = Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref : "User"
    },
    todo: String
})

module.exports = model("Todo",todoSchema)