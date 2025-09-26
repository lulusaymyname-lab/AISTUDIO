export default async function handler(req, res) {
  const { prompt } = req.body;
  const apiKey = process.env.ULAZAI_API_KEY;

  // Replace with UlazAI image generation call
  res.status(200).json({
    url: `https://dummyimage.com/600x400/000/fff&text=${encodeURIComponent(
      prompt
    )}`,
  });
}
