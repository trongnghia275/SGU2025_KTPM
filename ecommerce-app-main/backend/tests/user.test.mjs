import { describe, test, expect, beforeAll } from "@jest/globals";
import request from "supertest";
import app from "../app.js";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

describe("USER API UNIT TEST", () => {
  let adminToken;

  beforeAll(async () => {
    await userModel.deleteMany({});

    const hashed = await bcrypt.hash("12345678", 10);
    await userModel.create({
      name: "Test User",
      email: "test@gmail.com",
      password: hashed,
    });

    const res = await request(app).post("/api/user/admin").send({
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
    });

    adminToken = res.body.token;
  });

  test("User login success", async () => {
    const res = await request(app).post("/api/user/login").send({
      email: "test@gmail.com",
      password: "12345678",
    });

    expect(res.body.success).toBe(true);
  });

  test("Admin list users", async () => {
    const res = await request(app)
      .get("/api/user/list")
      .set("token", adminToken);

    expect(res.body.success).toBe(true);
  });
});
