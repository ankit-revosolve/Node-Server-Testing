const {hashPassword,comparePassword} = require("../../src/utils/hash")

test('hashPassword should hash the password',async ()=>{
    const hash = await hashPassword("hello")
    expect(hash).not.toBe("hello")
});

test('comparePassword should validate the password with hashed password stored in DB',async ()=>{
    const hashed = await hashPassword("hello");
    const compared = await comparePassword("hello",hashed)
    expect(compared).toBe(true)
})