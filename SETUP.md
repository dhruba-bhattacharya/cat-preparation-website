# Putting LRDI for CAT online

The `site` folder is the whole website. It works without accounts from the start: progress then stays in each visitor's browser. Steps 1 to 4 switch on login.

## 1. Create the database (Supabase)
1. Create an account and a new project at supabase.com. Pick a region close to your users, such as Mumbai.
2. Open **SQL Editor**, paste everything from `schema.sql`, and run it.

## 2. Connect the site
Open `site/config.js` in a text editor and fill in:
- `supabaseUrl`: your project URL
- `supabaseKey`: the **publishable** key (called "anon" in older projects). It is meant to be public. Never put the secret or service_role key here.
- `contactEmail`: an address visitors can write to

## 3. Put it on a host
Drag the `site` folder into Netlify (app.netlify.com/drop) or upload it to Cloudflare Pages. Both read the `_headers` file, which carries the security settings. You get a free address, and can add your own domain later.

Keep the site at the root of its address (`https://example.com/`), not in a subfolder.

## 4. Finish the login settings (Supabase, under Authentication)
1. **URL Configuration**: set Site URL to your live address, and add `https://YOUR-ADDRESS/**` to Redirect URLs. Without this, email links go to the wrong place.
2. **Email sending (needed before launch)**: Supabase's built-in email only reaches members of your own project team, at about 2 emails an hour. Add an email service (Brevo, Resend and others) under **Emails > SMTP Settings**. Most need a domain you own.
3. **Password settings**: set the minimum length to 8.
4. Google sign-in (optional): switch on the Google provider, then set `googleLogin:true` in `config.js`. With only Google sign-in in use, you can put off step 2.

## 5. Your admin account (only for you)
The answer key for your textbook is not in the `site` folder. It goes into the database, where only one account can read it.
1. Sign up on your live site with your own email and confirm it.
2. Open `admin.sql` (sent separately), replace `YOUR-EMAIL` with that email, and run it in Supabase's SQL Editor. If you ran an older `schema.sql`, run the new one first.
3. Reload your site. A **Book** tab appears for you and nobody else.

Never upload `admin.sql` to the site or share it, and use a strong password on this account.

## 6. Check it on the live address
- [ ] Create an account with an address that is not on your Supabase team, and open the link in the email
- [ ] Answer a question, sign in on your phone, and see it there
- [ ] Use "Forgot password?"
- [ ] Signed in as the test account, check that there is no Book tab
- [ ] Delete that test account
- [ ] Read `privacy.html` and make sure it matches what you do. Have it checked if you grow or start charging.

## Good to know
- Supabase pauses free projects after about a week without activity. Login stops until you restart the project; the lessons and questions keep working. Paid projects are not paused.
- Problem reports from visitors are in **Table Editor > reports**.
- To update the site, replace the files and keep your own `config.js`. Run `schema.sql` again whenever it changes. It keeps your data.
- When new chapters come out, run the new `admin.sql` too, to add their answer keys.
