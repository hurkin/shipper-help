# Signing In and Passwords

You use one account, your email address and password, for ShipperXL Web, Desktop and
Mobile, and for the [Hurkin Console](https://secure.hurkin.com/haal/).

| To | Go to |
|---|---|
| Work in ShipperXL | [app.shipperxl.com](https://app.shipperxl.com) |
| Reset a forgotten password | [Reset your password](https://secure.hurkin.com/haal/forgot-password) |
| Change your password, see your databases or your sign-in activity | [Hurkin Console](https://secure.hurkin.com/haal/) |

## Sign in to the web app

1. Enter your email address and click **Next**.
2. Choose your **Database**. The last one you used is already chosen.
3. Enter your password and click **Sign In**. If your company uses single sign-on
   (SSO), there is no password box: click **Sign In with SSO**.

## Approve a sign-in by email

A stolen or guessed password isn't enough to get into your account. When a sign-in has
the right password but doesn't look like your usual ones, we hold it and email you a
link.

You may be asked when you sign in from a network you haven't used in the last 90 days
**and** something else is new too, such as the country or the device, or there were
several wrong passwords just before. A new network on its own isn't enough.

1. The sign-in page says **Check your email to approve this sign-in**. Your password was
   right. You aren't signed in yet.

   ![[signin-approval-needed.png|320]]

2. Open the link in the email within 15 minutes, on any device.

   ![[signin-approval-email.png|560]]

3. Check the details. If it was you, click **Approve**.

   ![[signin-approval-page.png|480]]

4. **Go back to where you were signing in, and sign in again.** Approving doesn't sign
   you in by itself. That network is then trusted for 90 days.

**No email?** Check your spam folder. A new link is sent only after the first one runs
out, so wait 15 minutes and sign in again.

**Where** in the email is a two-letter country code and a network (IP) address. **When**
is in UTC, so it can be several hours from your own time.

SSO sign-ins are never held, as your organization does its own checks. Nor are API keys.

### If it wasn't you

Someone else knows your password.

1. Open the link and click **This Wasn't Me**. Your account is signed out everywhere and
   locked for 15 minutes.
2. [Reset your password](https://secure.hurkin.com/haal/forgot-password) right away, and
   change it anywhere else you use the same one.
3. Tell your administrator.

## This account is locked for now

10 wrong passwords within 15 minutes lock the account for 15 minutes. So does **This
Wasn't Me**. While it is locked, even the right password is refused.

![[signin-locked.png|320]]

Wait for the time shown, or [reset your password](https://secure.hurkin.com/haal/forgot-password)
to unlock it now. If it keeps happening and you aren't mistyping, look for a phone or
another computer with an old password saved.

## Too many failed sign-ins from your network

30 wrong passwords from one network within 5 minutes pause sign-in for everyone on it,
for up to 5 minutes. People already signed in aren't affected. Wait for the time shown.
Resetting your password doesn't help.

![[signin-network-paused.png|320]]

## Reset or change your password

**Forgot it, or it expired:** click **Reset your password** on the sign-in page. The
emailed link works for 30 minutes. Set the new password and you are signed in to the
Console.

**Know it, and want another:** in the [Hurkin Console](https://secure.hurkin.com/haal/),
click **Change Password**. You need your current password.

A password has 8 to 100 characters, with at least one uppercase letter, one lowercase
letter and one number. It can't be one you used recently.

## The Hurkin Console

![[console-dashboard.png|700]]

- **Open ShipperXL** opens a database without signing in again. A database that requires
  SSO still asks for it if you signed in to the Console with a password.
- With only one database, signing in takes you straight to it: into ShipperXL, or to
  the database's page in the Console if you own it.
- **Manage** (on a database you own) opens its users, roles, owners and licenses. In
  ShipperXL, your email address at the top right has **Manage Users & Subscription...**,
  which goes to the same place.
- **New Database** makes a database. See [Set Up a New Database](new-database.md).
- **My Activity** lists your recent account activity.
- Signing out of the Console in one browser signs you out of it in your others.

## Other messages

| Message | What to do |
|---|---|
| That email and password don't match | Check the email address too. The message is the same when there is no account for it. |
| Your email address isn't confirmed yet | Use the link in the validation email sent when you signed up. Check your spam folder. |
| You don't have access to *database* yet | Ask an owner of the database, usually someone at your company, to add you. See [User Accounts](user-accounts.md). |
| No Shipper databases were found for *email* | The same, or try the address your company uses for you. |
| Your session has ended | Sign in again. |

ShipperXL Desktop and Mobile follow the same rules and show similar messages.

## For administrators

- **Shared email addresses:** the approval link goes to the account's email address.
  Someone must be able to read it, so give each person their own account.
- **Programs and integrations** that sign in with a person's email and password can be
  held or locked. Use an [API key](api.md?id=api-keys).
- **SSO** with Google, Microsoft or Microsoft 365 can be required for a user or a whole
  database. Email [support@shipperxl.com](mailto:support@shipperxl.com) to set it up.

## Related

[User Accounts](user-accounts.md) · [Getting Started](getting-started.md) ·
[Install ShipperXL Mobile](install-mobile.md)
