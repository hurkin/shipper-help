# User Accounts

Each user signs in with their own ShipperXL account, tied to a contact in your
database. What they see depends on the company that contact belongs to and the
roles you give them.

## Add a user

1. An administrator opens the right company in
   [Companies and Contacts](../context/G008.md) (see *Which company* below) and
   uses **Add contact** to add the user as a **contact** (a person, not a company),
   with the email address they will sign in with.
2. An owner of the database then gives them access to it:
   1. In ShipperXL, click your email address at the top right, then **Manage Users &
      Subscription...**. Or sign in to the [Hurkin Console](https://secure.hurkin.com/haal/)
      and click **Manage** on the database.

      ![[web-manage-users.png|300]]

   2. On the **Users** tab, click **Add User**. Enter the same email address, tick their
      roles and click **Add User**.

      ![[console-add-user.png|450]]

   3. If they have an account already, that's all. If not, the **Invite User** page
      opens: enter their name and click **Send Invitation**.
3. A new user opens the emailed link within 7 days and sets a password. Your database
   then opens, signed in.

To change someone's roles later, click them on the **Users** tab.

Someone who asks for access with **Request access** on a sign-in page only sends us an
email. It doesn't give them access: an owner still adds them as above.

For approving sign-ins, locked accounts and passwords, see
[Signing In and Passwords](signing-in.md).

## Which company

**A user can see every record for the company their contact belongs to.**

- Relate your own staff to your own company. Being one of its contacts lets a
  person see everything.
- Relate a vendor's, customer's or other party's people to *their own* company.
  They then see only the records that involve that company.
- Owners are no exception: an owner sees every record only as one of your
  company's contacts.

Only an owner can make someone staff or change a staff member's sign-in: relating a
person to your company, and changing **Email** or **Active** on one of its contacts.
See [Your own company](../context/G008.md?id=your-own-company).

## Remove a user

An owner unticks **Active** on the user's contact. With no active contact for their
sign-in email, they no longer see your company's records, even if the HAAL account
still has roles. To stop them signing in to your database at all, remove them on its
**Users** tab in the Hurkin Console as well.

Give each person **one active contact** with their sign-in email. If their email is
on more than one, the dashboard warns them and links each contact so the extras can
be deactivated, keeping the one that belongs to the right company.

## What the dashboard shows

The dashboard names the database beside its help icon. A user from another
company also sees which companies' records they can reach, under the welcome:
*You have access to Acme.* Your own staff see only the database.

If a user's email isn't on an active contact of any company, the dashboard says
they aren't linked to any company, and see only the records they created and those
that name them. Add their email to a contact of their company (see *Add a user*).

## Reports for outside users

**Most reports aren't limited to the user's company.** Screens show an outside
user only their company's records, but a report shows whatever it finds, across
every company. Choose carefully which reports the roles you give outside users
include.

- **Safe:** reports on one record, opened from its screen, such as an agreement's,
  a bill's or a work order's. They show only the record the user opened.
- **Limited:** [Booking Status](../context/R154.md) and
  [Shipment Status (Legal)](../context/R143.md) are the only standard reports that
  narrow their choices to the user's own company.
- **Not safe:** reports covering many records or a company you choose, such as
  summaries, statements, inventory, rates and schedules, show every company's
  records. Keep them to roles for your own staff.

Custom reports aren't limited either, unless they are written to be (see
[Using Report Builder](report-builder.md)). In the web app, a custom report with no
description is shown to everyone, outside users included.

## Troubleshooting

A record newly linked to a user's company, for example a booking whose forwarder
was just set, can take up to 6 minutes to appear for that user. Removing a link
takes as long to hide the record.

*"You do not have permission to Shipment XXXXXX because your user account is not
affiliated with this record in any way."* Make sure the user's contact belongs to
the booking's shipper, its forwarder, or your own company.

## Related

[Signing In and Passwords](signing-in.md) ·
[Companies and Contacts](../context/G008.md) ·
[Install ShipperXL Mobile](install-mobile.md) for mobile roles ·
[Implementation Checklist](implementation-checklist.md)
