# ShipperXL APIs

ShipperXL has REST APIs for building your own apps and integrations.

- [HAAL API](https://documenter.getpostman.com/view/262290/2sAYdcrXZh): sign-in,
  users and databases.
- [Shipper API](https://documenter.getpostman.com/view/262290/2sAYdcrXZf): your
  ShipperXL data.

## Authentication

All authentication goes through HAAL, with either an API key or a user name and
password. For server apps, use an API key: a sign-in with a user name and password can be
held until the user approves it by email, or refused while the account is locked (see
[Signing In and Passwords](signing-in.md)).

A refused sign-in answers with a `ReturnCode` and a `Response` to show the user:

| HTTP status | `ReturnCode` | Meaning |
|---|---|---|
| 401 | 20 | The email and password don't match, the password has expired, or the account is deactivated. `Response` says which. |
| 401 | 31 | Held for approval. The user approves it from the emailed link, then signs in again. |
| 429 | 29 | The account is locked, or there were too many failed sign-ins from the network. Wait the seconds in the `Retry-After` header. |

A HAAL API call with a session that is unknown, closed or expired answers 401. Sign in
again for a new one.

## API keys

A database owner creates API keys in the Hurkin Console, on the database's
**Licenses** tab. An **API Key** license signs in as the user it names: it has that
user's features, narrowed by any roles checked on the key, and sees only the records
that user can see. It never manages what its user owns. See
[Create an API key](ai-assistants.md?id=_1-create-an-api-key-database-owner).

**Device** and **Service** keys sign in as no one, for machines and services. Hurkin
support sets those up.

## AI assistants (MCP)

To connect Claude, Codex, Cursor or another AI assistant to your database,
see [Connect an AI Assistant (MCP)](ai-assistants.md). The MCP server takes an API Key
license's key in an `api-key` header only, not a Bearer token.

## A typical user flow

1. The user gives their email address to your app.
2. Your app gets the list of ShipperXL databases they can use:
   `https://secure.hurkin.com/api/shp/user/instances?user=user@example.com`
3. The user gives their password.
4. Your app gets an authenticated session, with Basic authentication. The database
   code chosen is part of the URL for authentication, for example
   `https://secure.hurkin.com/api/shp/{database}/session`. The session returns a
   session id, user details, roles, feature access and settings.
5. To look up inventory for a SKU, your app calls the specific Shipper service for your database:
   - The base URL comes from the **SVCURL** setting in the session.
   - The ItemSKUId is part of the URL.
   - Use a Bearer authentication header with the base64-encoded session id

   For example, `https://api.shipperxl.com/api/sku/1764` returns the inventory for
   that SKU.

## A typical api-key flow

1. Your app gets an authenticated session using an api-key header. The database
   code chosen is part of the URL for authentication, for example
   `https://secure.hurkin.com/api/shp/{database}/session`. The session returns a
   session id, roles, feature access and settings.
2. To look up inventory for a SKU, your app calls the specific Shipper service for your database:
   - The base URL comes from the **SVCURL** setting in the session.
   - The ItemSKUId is part of the URL.
   - Use a Bearer authentication header with the base64-encoded session id, or use an api-key header with the API key (not encoded)

   For example, `https://api.shipperxl.com/api/sku/1764` returns the inventory for
   that SKU.

## Notes
   - Some endpoints include paging. The default paging is 250 items. If the rows received is 250, then call the next page for additional rows until the rows received is less than 250.

## Related

[Connect an AI Assistant (MCP)](ai-assistants.md) · [Using Power BI](power-bi.md) · [Using Report Builder](report-builder.md) ·
[Create Custom Reports](custom-reports.md)
