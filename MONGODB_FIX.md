# Fix: Vercel Can't Connect to MongoDB Atlas

## Why This Happens
Vercel runs your backend on dynamic IPs that change constantly.
MongoDB Atlas by default blocks all IPs except ones you whitelist.
So every Vercel deployment gets a new IP that Atlas has never seen → connection refused.

## The Fix (2 minutes)

### Step 1 — Open MongoDB Atlas
Go to: https://cloud.mongodb.com

### Step 2 — Network Access
Left sidebar → Security → Network Access → Click "Add IP Address"

### Step 3 — Allow All IPs (for Vercel)
Click the button: "Allow Access from Anywhere"
This sets the IP to: 0.0.0.0/0
Click Confirm.

That's it. Takes ~2 minutes to apply.

## Why 0.0.0.0/0 is safe for you
- Your MongoDB is still protected by your username + password in the URI
- Vercel's IPs are not predictable or static — you MUST use 0.0.0.0/0
- Every major EdTech platform on Vercel + Atlas uses this setting

## Also check your MONGO_URI format in Vercel
In Vercel dashboard → Settings → Environment Variables
MONGO_URI should look exactly like this:
mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/iq_pathshala?retryWrites=true&w=majority

Common mistakes:
❌ Missing ?retryWrites=true&w=majority at the end
❌ Special characters in password not URL-encoded
   (e.g. @ in password must be written as %40)
❌ Database name missing at the end (must have /iq_pathshala)
❌ NODE_ENV not set to "production" in Vercel env vars

## Test it
After whitelisting, visit:
https://iqpathshala.vercel.app/api/health
Should return: {"success":true,"message":"IQ Pathshala API running"}
