const {signToken,verifyToken} = require("../../src/utils/jwt")


test("signToken should make a jwt token for an id",async ()=>{
    const signed = await signToken("123");
    expect(signed).not.toBe("123")
})

test("verifyToken should validate the jwtToken",async()=>{
    const sentId = "hello"
    const signed =  await signToken(sentId)
    const {id} = await verifyToken(signed)
    expect(sentId).toBe(id)
})