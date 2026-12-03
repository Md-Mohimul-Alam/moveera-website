
import { Resend } from "resend";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (char) => {
    const entities: Record<string, string> = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };

    return entities[char];
  });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const getField = (key: string) => {
      const value = formData.get(key);
      return typeof value === "string" ? value.trim() : "";
    };

    const name = getField("name");
    const email = getField("email");
    const phone = getField("phone");
    const origin = getField("origin");
    const destination = getField("destination");
    const shippingMethod = getField("shippingMethod");
    const productDescription = getField("productDescription");
    const weight = getField("weight");
    const additionalInfo = getField("additionalInfo");

    if (
      !name ||
      !email ||
      !phone ||
      !origin ||
      !destination ||
      !shippingMethod ||
      !productDescription
    ) {
      return new Response("Please complete all required fields.", {
        status: 400,
      });
    }

    if (
      name.length > 100 ||
      email.length > 254 ||
      phone.length > 30 ||
      origin.length > 150 ||
      destination.length > 150 ||
      productDescription.length > 3000 ||
      weight.length > 100 ||
      additionalInfo.length > 500
    ) {
      return new Response("One or more fields are too long.", {
        status: 400,
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return new Response("Invalid email address.", { status: 400 });
    }

    if (!["Air", "Sea", "Domestic", "Not Sure"].includes(shippingMethod)) {
      return new Response("Invalid transportation method.", {
        status: 400,
      });
    }

    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.EMAIL_FROM;
    const to = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !from || !to) {
      console.error("Quote email environment variables are missing.");
      return new Response("Email service is not configured.", {
        status: 503,
      });
    }

    const resend = new Resend(apiKey);

    const result = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `New Quote Request: ${name}`,
      html: `
        <h2>New Transportation Quote Request</h2>

        <h3>Contact Information</h3>
        <p><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p><strong>Email:</strong> ${escapeHtml(email)}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone)}</p>

        <h3>Shipment Information</h3>
        <p><strong>Origin:</strong> ${escapeHtml(origin)}</p>
        <p><strong>Destination:</strong> ${escapeHtml(destination)}</p>
        <p><strong>Method:</strong> ${escapeHtml(shippingMethod)}</p>
        <p><strong>Goods:</strong> ${escapeHtml(productDescription)}</p>
        <p><strong>Weight / Volume:</strong> ${escapeHtml(weight || "Not provided")}</p>
        <p><strong>Additional Information:</strong> ${escapeHtml(additionalInfo || "None")}</p>
      `,
    });

    if (result.error) {
      console.error("Quote email failed:", result.error);
      return new Response("Unable to submit your quote request.", {
        status: 500,
      });
    }

    return new Response("Your quote request has been submitted successfully.", {
      status: 200,
    });
  } catch (error) {
    console.error("Quote API error:", error);
    return new Response("Something went wrong.", { status: 500 });
  }
}
