// Gives someone access to the admin console.
//
//   npm run admin:add -- someone@example.com "Full Name"
//
// Creates the login with a temporary password (printed once) if the person has
// no account yet, and adds them to the admin list. They should change the
// password under "My Account" after signing in.
// For the live project: node --env-file=.env.production.local scripts/add-admin.mjs ...
import crypto from "node:crypto";
import { createClient } from "@supabase/supabase-js";

const [email, ...nameParts] = process.argv.slice(2);
const fullName = nameParts.join(" ").trim();
if (!email || !email.includes("@") || !fullName) {
  console.error('Usage: npm run admin:add -- someone@example.com "Full Name"');
  process.exit(1);
}

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY;
if (!url || !key) {
  console.error("NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY must be set in the env file.");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { persistSession: false } });
const cleanEmail = email.trim().toLowerCase();

// Find an existing account, or create one.
let userId;
let tempPassword;
for (let page = 1; !userId; page++) {
  const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
  if (error) throw error;
  userId = data.users.find((u) => u.email?.toLowerCase() === cleanEmail)?.id;
  if (data.users.length < 200) break;
}
if (!userId) {
  tempPassword = "Jmd-" + crypto.randomBytes(9).toString("base64url");
  const { data, error } = await supabase.auth.admin.createUser({
    email: cleanEmail,
    password: tempPassword,
    email_confirm: true,
    user_metadata: { full_name: fullName },
  });
  if (error) {
    console.error("Could not create the login:", error.message);
    process.exit(1);
  }
  userId = data.user.id;
}

const { error } = await supabase.from("admin_users").upsert({ user_id: userId, full_name: fullName });
if (error) {
  console.error("Could not add to the admin list:", error.message);
  process.exit(1);
}

console.log(`Admin access ready for ${fullName} <${cleanEmail}>`);
if (tempPassword) console.log(`Temporary password: ${tempPassword}  (ask them to change it under "My Account")`);
else console.log("They already had a login; their password is unchanged.");
