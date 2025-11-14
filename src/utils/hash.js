const bycrypt = require("bcryptjs")

const hashPassword = async (password) => bycrypt.hash(password,10);

const comparePassword = async (password, hashedPass) => bycrypt.compare(password,hashedPass) 

module.exports = {hashPassword, comparePassword}