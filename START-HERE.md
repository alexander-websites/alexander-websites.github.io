# Start here

Everything for your restaurant website business is in this folder.

| File | What it is |
|---|---|
| `website/index.html` | **Your portfolio site**, which clients see first |
| `website/demos/cafe/` | Demo 1: Caffè Aurora (café) |
| `website/demos/pizzeria/` | Demo 2: Forno Rosso (pizzeria) |
| `website/demos/bistro/` | Demo 3: Lume (fine dining) |
| `website/assets/restaurant.css` | Shared design used by every restaurant site |
| `website/assets/restaurant.js` | Highlights today's hours and shows "Open now" |
| `pitch-scripts.md` | What to say in person, by email and on Instagram |
| `client-checklist.md` | What to collect from each client, plus a pre-launch check |
| `outreach-tracker.csv` | Your list of restaurants to contact (open it in Google Sheets) |

---

## Step 1: Personalize your portfolio (15 min)

Open `website/index.html` in a text editor (VS Code is free) and use **Find & Replace**:

- `Your Studio Name` → your business name
- `Your City` → your city
- `Your Name` → your first name
- `yourstudio@gmail.com` → your new Gmail address
- Change the prices in the Pricing section if you want different ones

Also replace "Your Studio Name" in the three demo files (inside the small black banner at the top).

## Step 2: Put it online for free with GitHub Pages

1. Create a free account at **github.com** (allowed from age 13, no payment or tax info needed).
2. Click **New repository** and name it exactly `yourusername.github.io`, using your GitHub username. Set it to **Public**.
3. Click **uploading an existing file**, then drag in everything **inside** the `website` folder (`index.html`, `assets`, `demos`). Click **Commit changes**.
4. Wait 1–2 minutes, then visit `https://yourusername.github.io`.

Your demos will be at `https://yourusername.github.io/demos/cafe/` and so on.

## Step 3: Make a site for a real client

1. Copy one demo folder (for example `demos/cafe`) and rename it to the client's name, like `demos/bar-mario`.
2. In its `index.html`, change:
   - **The `<title>` and `description`** at the top. Include the food type and city, e.g. "Bar Mario – Coffee & Panini in Modena". This is what shows up on Google.
   - **The `:root` colors and fonts** in the `<style>` block, to match their brand.
   - **The structured data** (`application/ld+json`) with their name, address, phone and hours.
   - **Every phone number**, which appears in several `tel:` links.
   - **The menu items and prices.**
   - **Opening hours.** Each row has `data-open="07:00-19:00"`: leave it `""` if closed, and use `"12:00-15:00,19:00-23:00"` for split hours.
   - **The map:** change `Piazza%20Maggiore%20Bologna` to their address (use `%20` for spaces).
3. **Add real photos.** Put photos in the client's folder, then in `restaurant.css` or the page's `<style>` add, for example:
   ```css
   .hero { --hero-image: url("hero.jpg"); }
   ```
   For the gallery and about photos, replace `<div class="photo">Photo 1</div>` with `<div class="photo" style="--photo:url('food1.jpg')"></div>`.
   **Compress photos first** at squoosh.app (aim for under 300 KB each), or the site will load slowly.
4. **Delete the black "Demo website" banner** on real client sites.
5. Run through `client-checklist.md` before launch.

## Step 4: Check quality

- Open the site on your phone and test every button.
- Check speed at **pagespeed.web.dev** and aim for 90+.
- Ask a friend to try "call" and "directions" on their phone.

## Things to remember
- Never enter fake age or tax info on any website.
- The client's domain name should be registered **in the client's name**.
- Get paid 50% before you start and 50% before the site goes live.
- Only meet clients at their restaurant during opening hours, and tell someone where you're going.
