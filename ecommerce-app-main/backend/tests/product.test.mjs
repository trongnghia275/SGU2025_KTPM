import { describe, test, expect, beforeAll } from "@jest/globals";
import request from "supertest";
import app from "../app.js";
import productModel from "../models/productModel.js";

describe("PRODUCT API UNIT TEST", () => {
  let productId;

  beforeAll(async () => {
    await productModel.deleteMany({});
  });

  test("Create product directly in DB", async () => {
    const product = await productModel.create({
      name: "Test Shirt",
      description: "Test description",
      price: 100,
      category: "Men",
      subCategory: "Topwear",
      sizes: ["M", "L"],
      bestseller: true,
      image: ["test.jpg"],
      date: new Date(),
    });

    productId = product._id;
    expect(product.name).toBe("Test Shirt");
  });

  test("List products", async () => {
    const res = await request(app).get("/api/product/list");
    expect(res.body.success).toBe(true);
    expect(res.body.products.length).toBe(1);
  });

  test("Remove product (direct DB)", async () => {
    await productModel.findByIdAndDelete(productId);
    const product = await productModel.findById(productId);
    expect(product).toBeNull();
  });
});
