import {test, expect} from "@playwright/test"
import { request } from "node:http"

test("Get user", async({request})=>{

    const res=await request.get("https://automationexercise.com/api/productsList")
    console.log(await res.json()) // return the response in json format
    expect(res.status()).toBe(200)

})

test.only("Create user", async({request})=>{
    const res1=await request.post("https://api.restful-api.dev/objects",
        {   
      data: {price: "Rs. 8236",brand: "Himalaya"},

      headers:{"Accept":"Application/json"}
        })
    console.log(await res1.json())
    await expect(res1.status()).toBe(201)


    });

test("Update user", async({request})=>{
request.put


})




