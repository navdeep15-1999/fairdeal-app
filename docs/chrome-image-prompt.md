I'm building a demo of a wholesale grocery app and need a clean product photo for each of the
46 products listed below. Please use this browser to find each product and collect the
direct URL of its best product image. Don't download anything: just collect the links.

WHERE TO LOOK
- Search on [SOURCE SITE — e.g. the brand's website, world.openfoodfacts.org, or another site
  you've chosen] for each product.
- If you can't find an exact match there, try the brand's official website before giving up.

HOW TO PICK THE IMAGE
- It must be the exact product and variant: same flavour and same size
  (e.g. "Kurkure Masala Munch 75 g", not Green Chutney and not 40 g).
- Front of the pack, the whole pack visible, on a plain white or light background.
- No hands, shelves, lifestyle photos, collages, or "offer"/price badges on the image.
- Pick the highest-resolution version available: open the image in a new tab or zoom in,
  and if the URL has a size parameter (like w=200, h=200, /200x200/), note the largest
  version that still loads.
- The link must open the image file directly (ending in .jpg, .png or .webp, or a CDN image
  link), not the product page.

HOW TO WORK
- Go through the list in order, in batches of about 10.
- After each batch, post that batch's rows of the results table so nothing is lost.
- Don't sign in anywhere, don't add anything to a cart, and close any popups
  (location, app download) without entering any details. If a site asks for a delivery
  location before showing products, pick any metro area such as Delhi.
- If a product has no match, write "NOT FOUND" and suggest the closest alternative you saw.

OUTPUT
At the end, give me one complete table in this exact format (no extra commentary
in between rows):

| file_name | product | image_url | page_url | match |
|---|---|---|---|---|
| parleg.jpg | Parle-G Original Glucose Biscuits 65 g | https://… | https://… | exact |

where match is one of: exact / close (say what's different) / NOT FOUND.

PRODUCTS (file_name — product, size)
parleg.jpg — Parle-G Original Glucose Biscuits, 65 g
goodday.jpg — Britannia Good Day Cashew Cookies, 100 g
marie.jpg — Britannia Marie Gold Biscuits, 120 g
hideseek.jpg — Parle Hide & Seek Choco Chip, 100 g
oreo.jpg — Cadbury Oreo Vanilla Creme Biscuit, 120 g
darkfantasy.jpg — Sunfeast Dark Fantasy Bourbon, 150 g
maggi.jpg — Maggi 2-Minute Masala Noodles, 70 g
yippee.jpg — Sunfeast YiPPee! Magic Masala Noodles, 65 g
kissan.jpg — Kissan Fresh Tomato Ketchup, 950 g
kurkure.jpg — Kurkure Masala Munch, 75 g
lays.jpg — Lay's India's Magic Masala Chips, 52 g
bhujia.jpg — Haldiram's Bhujia Sev, 200 g
alubhujia.jpg — Haldiram's Aloo Bhujia, 200 g
coke.jpg — Coca-Cola Original Taste, 300 ml
thumsup.jpg — Thums Up Strong Cola, 300 ml
sprite.jpg — Sprite Lime Flavoured Drink, 300 ml
mountaindew.jpg — Mountain Dew Citrus Rush, 250 ml
frooti.jpg — Frooti Mango Drink, 125 ml
redbull.jpg — Red Bull Energy Drink, 250 ml
bisleri.jpg — Bisleri Packaged Drinking Water, 1 L
nescafe.jpg — Nescafé Classic Instant Coffee, 100 g
bru.jpg — Bru Instant Coffee, 50 g
horlicks.jpg — Horlicks Classic Malt, 500 g
bournvita.jpg — Cadbury Bournvita Health Drink, 500 g
aashirvaad.jpg — Aashirvaad Shudh Chakki Atta, 10 kg
tata_salt.jpg — Tata Salt Vacuum Evaporated, 1 kg
sugar.jpg — Madhur Pure Refined Sugar, 1 kg
saffola.jpg — Saffola Gold Refined Oil, 1 L
amul_butter.jpg — Amul Pasteurised Butter, 100 g
mdh.jpg — MDH Garam Masala, 100 g
dairymilk.jpg — Cadbury Dairy Milk Chocolate, 24 g
kitkat.jpg — Nestlé KitKat 2 Finger Wafer, 13 g
5star.jpg — Cadbury 5 Star Chocolate Bar, 22 g
munch.jpg — Nestlé Munch Crunchy Wafer, 9 g
mentos.jpg — Mentos Mint Chewy Dragees, 37 g
dettol.jpg — Dettol Original Bathing Soap, 125 g
lifebuoy.jpg — Lifebuoy Total 10 Soap, 100 g
dove.jpg — Dove Cream Beauty Bathing Bar, 100 g
parachute.jpg — Parachute Pure Coconut Oil, 250 ml
vaseline.jpg — Vaseline Aloe Soothe Body Lotion, 400 ml
pondscream.jpg — Pond's Cold Cream, 100 ml
chyawanprash.jpg — Dabur Chyawanprash, 1 kg
honey.jpg — Dabur Honey 100% Pure, 250 g
surf.jpg — Surf Excel Easy Wash Detergent, 1 kg
vim.jpg — Vim Lemon Dishwash Bar, 135 g
harpic.jpg — Harpic Power Plus Toilet Cleaner, 500 ml
