// tests/userService.test.ts
import { fetchAllUsers } from "../src/services/userService";

test("fetches users", async () => {
  const users = await fetchAllUsers();
  expect(Array.isArray(users)).toBe(true);
  expect(users.length).toBeGreaterThan(0);
});
