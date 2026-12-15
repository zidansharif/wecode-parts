# Updating order statuses (orders.json)

Customers can check an order with the **Scan** button in the top bar of
https://zidansharif.github.io/wecode-parts/ by typing the order number or scanning the QR code
on their confirmation page.

The site first looks in **orders.json** (in this folder, and served at
https://zidansharif.github.io/wecode-parts/orders.json). If the order is not listed there,
it falls back to the order saved in the customer's own browser, which is always "Pre-ordered".

## How to edit on GitHub

1. Open https://github.com/zidansharif/wecode-parts
2. Switch the branch selector (top left of the file list) from **main** to **gh-pages**.
   The live site is published from **gh-pages**, so that is the copy that matters.
3. Click **orders.json**, then the pencil icon (**Edit this file**).
4. Add or change the order entry (see below).
5. Click **Commit changes...** and confirm.
6. Wait about a minute for GitHub Pages to rebuild, then check the order on the site.
   The site always loads the newest orders.json (no cache).

(You can also edit the copy on **main** to keep it in sync, but only **gh-pages** is live.)

## Format

\`\`\`json
{
  "orders": {
    "WCP-12345": {
      "status": "Shipped",
      "date": "2026-12-15",
      "note": "Your parcel is on its way and should arrive in 2 days."
    },
    "WCP-54321": { "status": "Ready for pickup" }
  }
}
\`\`\`

- The key is the order number, exactly as shown to the customer: \`WCP-\` followed by 5 digits.
- **status** must be one of: \`Pre-ordered\`, \`Confirmed\`, \`Paid\`, \`Shipped\`, \`Ready for pickup\`, \`Delivered\`, \`Cancelled\`.
- **note** (optional): a short message shown to the customer.
- **date** (optional): e.g. \`2026-12-15\`. If omitted, the date the order was placed is used when the customer checks from the device they ordered on.
- **items** and **total** (optional): shown if given. Otherwise the items are taken from the customer's device when available.
- Separate entries with commas. Lines starting with \`//\` are comments and are ignored.

orders.json already contains a commented example entry you can copy.

If the file has a mistake (for example a missing comma or quote), the site simply ignores it and
falls back to the orders saved on the customer's device, so check your JSON after editing
(for example with https://jsonlint.com, after removing the comment lines).
