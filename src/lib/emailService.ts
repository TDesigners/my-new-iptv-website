// src/lib/emailService.ts
import { siteConfig } from '@/config/site';

interface OrderDetails {
  fullName: string;
  email: string;
  planName: string;
  duration: string;
  price: number;
}

export const sendOrderConfirmationEmail = async (orderDetails: OrderDetails): Promise<boolean> => {
  console.log("Simulating sending order confirmation email...");
  console.log("To:", orderDetails.email);
  console.log("Subject:", "Your Ranked IPTV Order Confirmation");
  console.log("Body:");
  console.log(`
    Dear ${orderDetails.fullName},

    Thank you for your order with ${siteConfig.name}!

    Your order for the "${orderDetails.planName}" plan (${orderDetails.duration}) has been successfully placed.
    Total amount paid: $${orderDetails.price.toFixed(2)}

    We are currently processing your subscription. You will receive another email shortly with your activation details and instructions.

    In the meantime, if you have any questions, please do not hesitate to contact our support team:
    Email: ${siteConfig.contactEmail}
    WhatsApp: ${siteConfig.whatsappLink}
    Telegram: ${siteConfig.telegramLink}

    Thank you for choosing ${siteConfig.name} for your premium streaming access!

    Best regards,
    The ${siteConfig.name} Team
    ${siteConfig.seo.openGraph.url}
  `);

  // In a real application, this would involve an API call to an email service (e.g., SendGrid, Mailgun)
  // const response = await fetch('/api/send-email', {
  //   method: 'POST',
  //   headers: {
  //     'Content-Type': 'application/json',
  //   },
  //   body: JSON.stringify({
  //     to: orderDetails.email,
  //     subject: "Your Ranked IPTV Order Confirmation",
  //     body: "...", // HTML or plain text email body
  //   }),
  // });
  // return response.ok;

  return new Promise((resolve) => {
    setTimeout(() => {
      console.log("Email simulation complete.");
      resolve(true); // Simulate success
    }, 1000);
  });
};