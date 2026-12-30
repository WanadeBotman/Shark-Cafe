# Shark Café | Burgers, braai and ice-cold drinks

Shark Café is an ordering website for a burger and braai takeaway in Johannesburg. Customers browse the menu, build an order and watch the total add up. Then they send the order to the café on WhatsApp, for collection or delivery.

It is built with plain HTML, CSS and JavaScript, with no frameworks and no build step.

**Live demo:** [wanadebotman.github.io/Shark-Cafe](https://wanadebotman.github.io/Shark-Cafe/)

![Shark Café home page with the smash burger hero](docs/home.jpg)

## Features

- **Menu.** 18 items in six groups: burgers, braai, wraps, sides, drinks and something sweet. Filter buttons show how many items are in each group. Prices are in rand.
- **Braai.** Boerewors, chicken sosaties, lamb chops, BBQ ribs and a braai platter for two.
- **Drinks with flavours.** The ice-cold soda and the 2L cold drink come in Coke or Cola, Cream Soda, Orange, Lemon-Lime, Granadilla and Ginger Beer. Iced tea comes in lemon or peach, and bottled water in still or sparkling. Each flavour is a separate line on the order.
- **Order ticket.** The order looks like a paper docket, with an order number, the date, each line with plus and minus buttons, and the subtotal, delivery fee and total.
- **Collect or delivery.** Delivery adds a flat R25 fee and asks for an address.
- **WhatsApp ordering.** Sending the order opens WhatsApp with a message already written out: the order number, the name, collection or delivery, the address, every item and the total.
- **Open now.** The header shows whether the café is open, using Johannesburg time, and when it opens next. The Visit section lists the hours for the week and marks today.
- **Saved order.** The order stays in the browser (`localStorage`), so a refresh does not empty it.
- **Built for phones.** On a phone a bottom bar links to Home, Menu and Visit and shows the order total. The menu turns into a list of compact cards.

## Screenshots

<p>
  <img src="docs/menu-braai.jpg" alt="The menu filtered to braai: boerewors, sosaties and lamb chops" width="49%" />
  <img src="docs/menu-drinks.jpg" alt="The drinks menu with flavour choices and the 2L Coke" width="49%" />
</p>
<p>
  <img src="docs/order.jpg" alt="The order form and paper order ticket with a total of R471" width="49%" />
  <img src="docs/about.jpg" alt="The About section with a photo of ribs" width="49%" />
</p>
<p>
  <img src="docs/phone-home.jpg" alt="Shark Café home page on a phone" width="32%" />
  <img src="docs/phone-menu.jpg" alt="Drinks menu on a phone" width="32%" />
</p>

## Set it up for a real café

In `script.js`, change these values to the café's own details. The numbers in the repo are placeholders.

```js
const WHATSAPP_NUMBER = "27000000000"; // digits only, with the country code
const CALL_NUMBER = "+27000000000";
const DELIVERY_FEE = 25;               // in rand
```

The menu is the `menuItems` list in `script.js`. Each item has a name, a price, a group, a photo from `thumbnails/` and, for drinks, an optional list of flavours.

## Run it locally

```bash
git clone https://github.com/WanadeBotman/Shark-Cafe.git
cd Shark-Cafe
python3 -m http.server 8000
```

Then open http://localhost:8000. You can also open `index.html` straight from the folder.

## Tech stack

- **HTML.** One page with the menu, About, Visit and order sections, plus an inline icon set.
- **CSS.** A dark, smoky look with red, honey and mint glows, and an order ticket styled like a paper docket. The fonts are Bricolage Grotesque for headings, Geist for text and Geist Mono for prices and order numbers.
- **JavaScript.** Plain JavaScript for the menu, flavours, order state, totals, the WhatsApp message and the open-now status.

## Project structure

```text
├── index.html      # Page layout, icons and the order form
├── style.css       # All styling, including the phone layout
├── script.js       # Menu, order, WhatsApp message and opening hours
├── thumbnails/     # Menu and section photos
├── docs/           # Screenshots for this README
└── LICENSE
```

## Photo credits

- The 2L Coca-Cola bottle is from a photo by Rémy Ryan Robert on [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Une_bouteille_de_Coca-Cola_2_Litres.JPG), licensed [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/). It was cut out and placed on a dark backdrop, and the edited version is shared under the same licence.
- The new braai and drink photos are from [Pexels](https://www.pexels.com/).

## Licence

The code is under the [MIT License](LICENSE). Shark Café is a demo, not a real business.

Built by [WanadeBotman](https://github.com/WanadeBotman).
