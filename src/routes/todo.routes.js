const {Router} = require("express")
const authMiddleware = require("../middleware/auth")
const {createTodo,getTodos} = require("../controllers/todo.controller")

const router = Router()

router.post("/",authMiddleware,createTodo);
router.get("/",authMiddleware,getTodos);

module.exports = router;