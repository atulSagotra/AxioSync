// src/index.ts
import { fetchAllUsers } from './services/userService';

async function main() {
  try {
    const users = await fetchAllUsers();
    console.log('Fetched users:', users);
  } catch (err) {
    console.error('API error:', err);
  }
}
main();
