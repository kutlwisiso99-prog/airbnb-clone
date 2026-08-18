import stripe from "../config/stripe.js";

export const createCheckoutSession = async (req, res) => {
  try {
    const {
      property,
      checkIn,
      checkOut,
      totalPrice,
    } = req.body;

    // Basic validation
    if (
      !property ||
      !checkIn ||
      !checkOut ||
      !totalPrice
    ) {
      return res.status(400).json({
        message: "Missing booking information.",
      });
    }

    const session =
      await stripe.checkout.sessions.create({
        payment_method_types: ["card"],

        mode: "payment",

        line_items: [
          {
            price_data: {
              currency: "zar",

              product_data: {
                name: "Airbnb Property Booking",
              },

              unit_amount: Math.round(
                Number(totalPrice) * 100
              ),
            },

            quantity: 1,
          },
        ],

        success_url:
          "http://localhost:5173/payment-success",

        cancel_url:
          "http://localhost:5173/payment-cancelled",

        metadata: {
          property: String(property),
          checkIn: String(checkIn),
          checkOut: String(checkOut),
          userId: String(req.user._id),
        },
      });

    res.status(200).json({
      url: session.url,
    });
  } catch (error) {
    console.error(
      "Stripe Checkout Error:",
      error
    );

    res.status(500).json({
      message:
        "Unable to create Stripe checkout session.",
    });
  }
};