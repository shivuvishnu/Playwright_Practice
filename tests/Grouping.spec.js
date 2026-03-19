import {test, expect} from "@playwright/test"


test.describe("this is group1", ()=>{

test("test1", async({page})=>{
console.log("this is test 1")

})
                
test("test2", async({page})=>{
console.log("this is test 2")

})

})


test.skip("this is group2", ()=>{

test("test3", async({page})=>{
 console.log("this is test 3")

})
                
test("test4", async({page})=>{
console.log("this is test 4")

})
})

test.beforeEach(async()=>{
console.log("this is before each")
})

test.afterAll(async()=>{
console.log("this is afterall")
})

test.beforeAll(async()=>{
console.log("this is beforeall")
})


test.afterEach(async()=>{
console.log("this is aftereach")
})

