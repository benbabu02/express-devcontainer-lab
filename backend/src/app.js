import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

let categories = ['successQuotes', 'perseveranceQuotes', 'happinessQuotes'];

let successQuotes = [
  {
    'quote': 'Success is not final, failure is not fatal: It is the courage to continue that counts.',
    'author': 'Winston S. Churchill'
  },
  {
    'quote': 'The way to get started is to quit talking and begin doing.',
    'author': 'Walt Disney'
  }
];

let perseveranceQuotes = [
  {
    'quote': 'It’s not that I’m so smart, it’s just that I stay with problems longer.',
    'author': 'Albert Einstein'
  },
  {
    'quote': 'Perseverance is failing 19 times and succeeding the 20th.',
    'author': 'Julie Andrews'
  }
];

let happinessQuotes = [
  {
    'quote': 'Happiness is not something ready made. It comes from your own actions.',
    'author': 'Dalai Lama'
  },
  {
    'quote': 'For every minute you are angry you lose sixty seconds of happiness.',
    'author': 'Ralph Waldo Emerson'
  }
];


app.get("/", (req, res) => {
  res.json({ ok: true, msg: "Hello from Express inside a Dev Container!", name: "Ben" });
});

app.get("/health", (req, res) => {
  res.status(200).send("healthy");
});

app.get("/math/circle/:r", (req, res) => {
  const r = Number(req.params.r);

  if (Number.isNaN(r)) {
    return res.status(400).json({ error: "Radius must be a number" });
  }

  const area = Math.PI * r * r;
  const circumference = Math.PI * 2 * r;

  res.json({
    area: Number(area.toFixed(2)),
    circumference: Number(circumference.toFixed(2)),
  });
});

app.get("/math/rectangle/:width/:height", (req, res) => {
  const width = Number(req.params.width);
  const height = Number(req.params.height);

  if (Number.isNaN(width) || Number.isNaN(height)) {
    return res.status(400).json({ error: "Width and height must be numbers" });
  }

  const area = width * height;
  const perimeter = 2 * (width + height);

  res.json({
    area,
    perimeter,
  });
});

app.get("/quotebook/categories", (req, res) => {
  const lines = categories.map(c => `A possible category is ${c}`);
  res.type("text/plain").send(lines.join("\n"));
});

app.get("/quotebook/quote/:category", (req, res) => {
  const category = req.params.category;

  if (!categories.includes(category)) {
    return res
      .status(400)
      .json({ error: `no category listed for ${category}` });
  }

  const list = {
    successQuotes,
    perseveranceQuotes,
    happinessQuotes
  }[category];

  const randomQuote = list[Math.floor(Math.random() * list.length)];

  res.json(randomQuote);
});

app.post("/quotebook/quote/new", (req, res) => {
  const { category, quote, author } = req.body;

  if (!category || !quote || !author || !categories.includes(category)) {
    return res
      .status(400)
      .json({ error: "invalid or insufficient user input" });
  }

  const targetArray = {
    successQuotes,
    perseveranceQuotes,
    happinessQuotes
  }[category];

  targetArray.push({ quote, author });

  res.type("text").send("Success!");
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
