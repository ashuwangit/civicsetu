process.env.JWT_SECRET = "test-secret";
const request = require("supertest");
const jwt = require("jsonwebtoken");
const app = require("../src/app");
const Request = require("../src/models/Request");

const url = "/api/staff/requests/aaaaaaaaaaaaaaaaaaaaaaaa/approve";
const cookie = (role) => "token=" + jwt.sign({ id: "1", role, wardNo: 2 }, "test-secret");

test("clerk cannot approve", async () => {
  const res = await request(app).post(url).set("Cookie", cookie("clerk"));
  expect(res.status).toBe(403);
});

test("admin can approve", async () => {
  jest.spyOn(Request, "findOneAndUpdate").mockResolvedValue({ status: "approved" });
  const res = await request(app).post(url).set("Cookie", cookie("admin"));
  expect(res.status).toBe(200);
  expect(res.body.status).toBe("approved");
});
