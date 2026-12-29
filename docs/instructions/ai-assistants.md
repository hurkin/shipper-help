# Connect an AI Assistant (MCP)

An AI assistant such as Claude, Codex, Cursor or Gemini can work with your
ShipperXL database through the **ShipperXL MCP server**. MCP (Model Context Protocol)
is the standard way assistants connect to other systems. Once it is connected, you can
ask in plain language:

- *What's waiting in the Inbound queue, and what's overdue?*
- *For booking 612345, which cargo isn't loaded yet?*
- *Which work orders were planned to finish yesterday but haven't?*
- *What is C12345?*
- *Run Booking Status for next week as Excel.*
- *Scale tickets and net tons per day for the last 30 days, inbound vs outbound.*

The assistant works under an **API key that acts as one ShipperXL user**. It sees
only what that user sees, and its changes show in each record's History under that
user's name.

Setting it up takes two steps:

1. A **database owner** creates an API key for the user in the Hurkin Console.
2. The user connects their assistant: ChatGPT and Claude by signing in to ShipperXL,
   other apps with the key.

## 1. Create an API key (database owner)

Only an owner of the database can create an API key. If you aren't one, send this page
to an owner, or email [support@shipperxl.com](mailto:support@shipperxl.com).

1. Sign in to the **[Hurkin Console](https://secure.hurkin.com/haal/)**.
2. Under **My Databases**, click **Manage** on your database. One you own is marked
   **Owner**. If it is your only database, its page opens by itself.

   ![[console-dashboard.png|700]]
3. Open the **Licenses** tab and click **Add API Key**.

   ![[console-licenses.png|700]]
4. Fill in the key:

   ![[console-add-api-key.png|600]]

   1. **User:** the person the key signs in as. You can choose yourself or anyone with a
      role in this database. Each user can have one API key per database.
   2. **Expires:** optional. Leave it empty for a key that doesn't expire, or set a date
      to have it stop on its own. **Start** is optional too.
   3. **Limit to roles (optional):** leave them all unchecked and the key has everything
      its user has. Check one or more roles to give the key only what those roles
      allow. It never gets more than its user has.
   4. Click **Save**.
5. If the user will connect ChatGPT or Claude by signing in, you're done: they don't need
   to see the key. For other apps, the key is in the **License Key** column of the new row. Click the row to see it whole. Copy it and give it to
   the user privately, for example in person or through a password manager. Don't send
   it in a chat or an email that others can read.

**Treat the key like a password.** Anyone who has it can do what its user can do in
ShipperXL. A key can't change passwords, users, licenses or the database itself, even
if its user is an owner.

### Stop a key

On the **Licenses** tab, click the key's row and untick **Active**, or delete the row.
The assistant stops working within a few minutes, ChatGPT and Claude included. Do the same when the person leaves, or if the key
may have been seen by someone else; then add a new key if they still need one.

### What the user's account decides

The key follows the user's account. When you change the user's roles, or the company
their contact belongs to (see [User Accounts](user-accounts.md)), the key changes with
them. A user from a customer's or vendor's company sees only that company's records,
through the assistant as on screen.

## 2. Connect your assistant (user)

The server's address is:

```text
https://api.shipperxl.com/mcp
```

**ChatGPT** and **Claude** connect by signing in to ShipperXL, as below. You need an API
key on the database (step 1), but you don't enter it anywhere. **Other apps** send the
key in an `api-key` header: in their examples, replace `YOUR_KEY` with your key.

### ChatGPT

1. In ChatGPT's settings, turn on developer mode for apps (connectors), then create a
   new app. What the menus are called, and whether your plan or workspace allows it,
   depends on ChatGPT; on a workspace plan, an administrator may need to do this.
2. Name it **ShipperXL**, enter the address above, and choose **OAuth** for
   authentication. Leave any client ID and secret empty.
3. Connect, then follow **Sign in and choose a database** below.

### Claude (claude.ai and Claude Desktop)

1. In Claude, open **Settings > Connectors** and add a custom connector.
2. Name it **ShipperXL** and enter the address above. Leave the rest empty.
3. Click **Connect**, then follow **Sign in and choose a database** below.

A connector added on claude.ai is also in Claude Desktop and the Claude mobile apps. On a
Team or Enterprise plan, an owner of your Claude organization may need to allow custom
connectors first. A connector you added earlier with an `api-key` header keeps working.

### Sign in and choose a database

1. ChatGPT or Claude opens the Hurkin Console. Sign in as you usually do: with Microsoft,
   Google or your password.
2. Choose the database. One you can't choose says why: you need an active API key on it,
   and one that requires single sign-on needs you to sign in that way.
3. Check that the page names the app you came from, and click **Allow**.

You stay connected as long as you use it at least once every 90 days. You'll need to
connect again if you change your password, or answer **This Wasn't Me** to a sign-in
email. To use another database, disconnect and connect again.

### Claude Code

In a terminal:

```sh
claude mcp add --transport http --scope user shipperxl https://api.shipperxl.com/mcp
```

`--scope user` makes ShipperXL available in every folder. Start Claude Code, type `/mcp`,
choose **shipperxl** and sign in. To use your key instead, add
`--header "api-key: YOUR_KEY"` to the command.

### Codex

1. Put your key in an environment variable named `SHIPPERXL_KEY`.
2. Add this to `~/.codex/config.toml`:

   ```toml
   [mcp_servers.shipperxl]
   url = "https://api.shipperxl.com/mcp"
   env_http_headers = { "api-key" = "SHIPPERXL_KEY" }
   ```

### Cursor

Add this to `~/.cursor/mcp.json` (every project) or `.cursor/mcp.json` (one project):

```json
{
  "mcpServers": {
    "shipperxl": {
      "url": "https://api.shipperxl.com/mcp",
      "headers": { "api-key": "YOUR_KEY" }
    }
  }
}
```

### VS Code

Add this to `.vscode/mcp.json`. VS Code asks for the key the first time and keeps it
out of the file:

```json
{
  "inputs": [
    { "type": "promptString", "id": "shipperxl-key", "description": "ShipperXL API key", "password": true }
  ],
  "servers": {
    "shipperxl": {
      "type": "http",
      "url": "https://api.shipperxl.com/mcp",
      "headers": { "api-key": "${input:shipperxl-key}" }
    }
  }
}
```

### Gemini CLI

Add this to `~/.gemini/settings.json`:

```json
{
  "mcpServers": {
    "shipperxl": {
      "httpUrl": "https://api.shipperxl.com/mcp",
      "headers": { "api-key": "YOUR_KEY" }
    }
  }
}
```

### Other apps and your own agents

Any app or agent that can send an `api-key` header to a remote (Streamable HTTP) MCP
server can connect the same way.

## What the assistant can do

- **Find and read records:** bookings, agreements, bills, cargo, scale tickets, work
  orders, companies, SKUs, inventory, inspections, carrier contracts and queues, through
  the same screens' rules as the web app. Answers include record numbers and links that
  open the record in the web app.
- **Look up reference data,** such as locations, items, commodities, price lists and
  ports.
- **Run reports** the user can run in Reports, standard or custom. It returns a link to
  the file, or reads a CSV itself.
- **Answer totals and trends** over time from the reporting data, which reloads every
  3 hours. Only your own staff get this: the reporting data isn't limited by company,
  so a customer's or vendor's key doesn't have it.
- **Create or change one record at a time,** where the user's roles allow it:
  agreements, bookings, open bills, cargo, work orders, inspections, companies and
  their contacts and addresses, queue membership, SKUs, price and cost lists, inventory
  counts, assets, custom field values, and carrier contract notes, with their lines and
  notes. The assistant first shows what would change and saves nothing; it saves only
  after you agree. A save can send the notifications set up for that record, just as
  the same save in the web app does.
- **Number new records as the web app does.** A new agreement, booking, bill, cargo,
  work order or SKU gets its next number when you agree to the save, unless you give
  it one; a preview uses up no number. A new agreement, bill or booking joins its
  starting queues.

It can't:

- send email or text messages of its own, or delete anything;
- change your own company or its contacts;
- complete or post a bill, or change one that is completed or posted;
- create or change scale tickets;
- remove an inspection's related items;
- change payments, carrier contracts (their notes are fine), documents, attachments,
  items, notifications, queue setup, settings or reference data;
- receive, move or ship inventory, or make bulk changes.

Ask it, and it says so; do these in the web app.

A key, or an app you signed in to, can make 60 requests a minute and 30 saves an hour.

## Good to know

- **Each app uses one machine on the key.** Claude Code, Codex and Cursor each sign in
  as their own machine, so they don't take seats from your people. If an app is refused
  because the key's license is full, close the apps you no longer use with ShipperXL; a
  seat frees up when its sign-in expires.
- **Report links are private.** A report link opens that report, as you, for anyone who
  has it, until your sign-in expires (about 18 hours). Download the file and share that
  instead.
- **Agree within 30 minutes.** A preview can be saved for 30 minutes, and only if
  nobody has changed the record since. After that, ask the assistant to show the
  change again.
- **Check what it tells you.** Assistants can misread a question or a result. Ask for
  the record numbers and links behind an answer, and check anything that matters before
  you act on it.

## Troubleshooting

- **You have no API key for this database** (when connecting ChatGPT or Claude): ask an
  owner of the database to add one, as in step 1, then click **Check Again**.
- **ChatGPT or Claude asks you to connect again:** the connection ended (see
  [Sign in and choose a database](#sign-in-and-choose-a-database)), or the key was
  made inactive or expired. Connect again; the page says if the key is the problem.
- **401, or the key is refused:** the key is wrong, inactive or expired. Check the
  key's row on the **Licenses** tab.
- **"/mcp takes an API Key license's key":** the key is a Device or Service key, which
  can't be used here. Ask an owner for an **API Key** license, as in step 1.
- **"Your roles don't include …":** the key's user, or the roles checked on the key,
  don't include that screen. An owner can change the user's roles in the Console.
- **No analytics tools:** the key's user isn't one of your own staff. See
  [User Accounts](user-accounts.md).
- **"Too many calls":** wait the time it gives and try again.
- **The assistant can't save a change you agreed to,** or says it has no
  `preview_token`: its list of ShipperXL tools is older than the server's. Reconnect
  ShipperXL in your app (in Claude Code, type `/mcp`), then ask again.

## Related

[ShipperXL APIs](api.md) · [User Accounts](user-accounts.md) ·
[Create Custom Reports](custom-reports.md)
