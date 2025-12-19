import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import productModel from "../models/productModel.js";

describe("PRODUCT API UNIT TEST", () => {
  let productId;

  beforeAll(async () => {
    await productModel.deleteMany({});
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  // =========================
  // ADD PRODUCT
  // =========================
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
    });

    productId = product._id;

    expect(product.name).toBe("Test Shirt");
    expect(product.sizes).toContain("M");
  });

  // =========================
  // LIST PRODUCT
  // =========================
  test("List products", async () => {
    const res = await request(app).get("/api/product/list");

    expect(res.body.success).toBe(true);
    expect(res.body.products.length).toBe(1);
    expect(res.body.products[0].name).toBe("Test Shirt");
  });

  // =========================
  // REMOVE PRODUCT
  // =========================
  test("Remove product", async () => {
    const res = await request(app)
      .post("/api/product/remove")
      .send({ id: productId });

    expect(res.body.success).toBe(true);

    const product = await productModel.findById(productId);
    expect(product).toBeNull();
  });
});
