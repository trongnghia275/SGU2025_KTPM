import request from "supertest";
import mongoose from "mongoose";
import app from "../app.js";
import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

describe("USER API UNIT TEST", () => {
  let testUser;
  let adminToken;

  beforeAll(async () => {
    // Clear users
    await userModel.deleteMany({});

    // Create test user
    const hashedPassword = await bcrypt.hash("12345678", 10);
    testUser = await userModel.create({
      name: "Test User",
      email: "testuser@gmail.com",
      password: hashedPassword,
      isBlocked: false,
    });

    // Admin login
    const res = await request(app)
      .post("/api/user/admin")
      .send({
        email: process.env.ADMIN_EMAIL,
        password: process.env.ADMIN_PASSWORD,
      });

    adminToken = res.body.token;
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  // =========================
  // LOGIN
  // =========================
  test("User login success", async () => {
    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "testuser@gmail.com",
        password: "12345678",
      });

    expect(res.body.success).toBe(true);
    expect(res.body.token).toBeDefined();
  });

  test("Login fail - wrong password", async () => {
    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "testuser@gmail.com",
        password: "wrongpass",
      });

    expect(res.body.success).toBe(false);
  });

  // =========================
  // LIST USERS (ADMIN)
  // =========================
  test("Admin list users", async () => {
    const res = await request(app)
      .get("/api/user/list")
      .set("token", adminToken);

    expect(res.body.success).toBe(true);
    expect(res.body.users.length).toBe(1);
    expect(res.body.users[0].email).toBe("testuser@gmail.com");
  });

  // =========================
  // BLOCK / UNBLOCK
  // =========================
  test("Block user", async () => {
    const res = await request(app)
      .post("/api/user/block")
      .set("token", adminToken)
      .send({
        id: testUser._id,
        block: true,
      });

    expect(res.body.success).toBe(true);

    const user = await userModel.findById(testUser._id);
    expect(user.isBlocked).toBe(true);
  });

  test("Blocked user cannot login", async () => {
    const res = await request(app)
      .post("/api/user/login")
      .send({
        email: "testuser@gmail.com",
        password: "12345678",
      });

    expect(res.body.success).toBe(false);
  });

  test("Unblock user", async () => {
    const res = await request(app)
      .post("/api/user/block")
      .set("token", adminToken)
      .send({
        id: testUser._id,
        block: false,
      });

    expect(res.body.success).toBe(true);

    const user = await userModel.findById(testUser._id);
    expect(user.isBlocked).toBe(false);
  });
});
