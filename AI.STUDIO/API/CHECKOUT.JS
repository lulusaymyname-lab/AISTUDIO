export default async function handler(req, res) {
  res.status(200).json({
    starter: process.env.PAYPAL_SUBSCRIPTION_STARTER,
    pro: process.env.PAYPAL_SUBSCRIPTION_PRO,
    agency: process.env.PAYPAL_SUBSCRIPTION_AGENCY,
    oneTime: process.env.PAYPAL_ONE_TIME_PROJECT,
  });
}
