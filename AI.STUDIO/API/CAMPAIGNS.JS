export default async function handler(req, res) {
  const { prompt } = req.body;

  // Call UlazAI API (placeholder for now)
  const ulazResponse = [
    `Ad concept for: ${prompt} – Version 1`,
    `Ad concept for: ${prompt} – Version 2`,
    `Ad concept for: ${prompt} – Version 3`,
    `Ad concept for: ${prompt} – Version 4`,
  ];

  res.status(200).json({ variations: ulazResponse });
}
