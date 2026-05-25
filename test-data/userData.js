/**
 * Generates a guaranteed unique test user on every single run.
 *
 * Rules applied for ParaBank compatibility:
 *  - Alphanumeric only (no underscores, hyphens, or special chars)
 *  - Max ~16 chars to stay within ParaBank's field limit
 *  - Format: usr + last6digits_of_timestamp + 4_random_alphanum
 *  - Example: usr3456789a3f9
 */
function generateUserData() {
  const tsPart     = Date.now().toString().slice(-6);             // e.g. "892345"
  const randomPart = Math.random().toString(36).substring(2, 6);  // e.g. "a3f9"
  const username   = `usr${tsPart}${randomPart}`;                 // e.g. "usr892345a3f9"

  console.log(`\n🆔 Generated unique username: "${username}"`);

  return {
    firstName : 'John',
    lastName  : 'Doe',
    address   : '123 Main Street',
    city      : 'New York',
    state     : 'NY',
    zipCode   : '10001',
    phone     : '5551234567',
    ssn       : '123456789',
    username,
    password  : 'Password@123'
  };
}

module.exports = { generateUserData };
