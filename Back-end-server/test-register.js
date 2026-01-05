import dotenv from 'dotenv';
import fetch from 'node-fetch';

dotenv.config();

async function testRegister() {
  const url = `http://localhost:${process.env.PORT || 4000}/api/auth/register`;
  const body = {
    username: "TestUser",
    email: process.env.SENDER_EMAIL,
    password: "TestPassword123"
  };

  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    console.log('Response status:', res.status);
    console.log('Response body:', data);
  } catch (err) {
    console.error('Request error:', err);
  }
}

testRegister();
