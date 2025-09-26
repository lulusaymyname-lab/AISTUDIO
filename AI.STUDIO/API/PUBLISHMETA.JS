export default async function handler(req, res) {
  const token = process.env.META_ACCESS_TOKEN;
  // Placeholder: real Meta API call goes here
  res.status(200).json({ success: true, message: "Published to Meta!" });
}
