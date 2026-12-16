const crypto = require("node:crypto");
const readline = require("node:readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question("Enter your resume access password: ", (password) => {
  if (password.length < 12) {
    console.error("Use a password containing at least 12 characters.");
    rl.close();
    process.exitCode = 1;
    return;
  }

  const salt = crypto.randomBytes(16).toString("hex");

  const hash = crypto
    .scryptSync(password, salt, 64)
    .toString("hex");

  const secret = crypto
    .randomBytes(32)
    .toString("hex");

  console.log("\nAdd these values to .env.local:\n");

  console.log(`RESUME_PASSWORD_SALT=${salt}`);
  console.log(`RESUME_PASSWORD_HASH=${hash}`);
  console.log(`RESUME_SESSION_SECRET=${secret}`);

  rl.close();
});