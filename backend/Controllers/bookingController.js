import Booking from "../models/Booking.js";
import Accommodation from "../models/Accommodation.js";

/*
Create Booking
*/
export const createBooking = async (req, res) => {
  try {
    const {
      property,
      checkIn,
      checkOut,
      guests,
    } = req.body;

    // Check required fields
    if (
      !property ||
      !checkIn ||
      !checkOut ||
      !guests
    ) {
      return res.status(400).json({
        message:
          "Property, check-in, check-out and guests are required.",
      });
    }

    // Find property
    const accommodation =
      await Accommodation.findById(property);

    if (!accommodation) {
      return res.status(404).json({
        message: "Property not found",
      });
    }

    // Validate number of guests
    if (Number(guests) < 1) {
      return res.status(400).json({
        message:
          "At least one guest is required.",
      });
    }

    if (
      Number(guests) >
      accommodation.maxGuests
    ) {
      return res.status(400).json({
        message: `This property allows a maximum of ${accommodation.maxGuests} guests.`,
      });
    }

    // Convert dates
    const start = new Date(checkIn);
    const end = new Date(checkOut);

    // Check valid dates
    if (
      isNaN(start.getTime()) ||
      isNaN(end.getTime())
    ) {
      return res.status(400).json({
        message: "Invalid booking dates.",
      });
    }

    // Check dates
    if (end <= start) {
      return res.status(400).json({
        message:
          "Check-out date must be after check-in date.",
      });
    }

    // Calculate nights
    const nights = Math.ceil(
      (end - start) /
        (1000 * 60 * 60 * 24)
    );

    // Calculate total
    const totalPrice =
      nights *
      Number(accommodation.pricePerNight);

    // Check for overlapping bookings
    const existingBooking =
      await Booking.findOne({
        property,

        status: {
          $ne: "Cancelled",
        },

        checkIn: {
          $lt: end,
        },

        checkOut: {
          $gt: start,
        },
      });

    if (existingBooking) {
      return res.status(400).json({
        message:
          "This property is already booked for those dates.",
      });
    }

    // Create booking
    const booking =
      await Booking.create({
        property,
        guest: req.user._id,
        checkIn: start,
        checkOut: end,
        guests: Number(guests),
        totalPrice,
        status: "Confirmed",
      });

    // Return populated booking
    const populatedBooking =
      await Booking.findById(
        booking._id
      )
        .populate("property")
        .populate(
          "guest",
          "name email"
        );

    res.status(201).json({
      message:
        "Booking created successfully.",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error(
      "Create booking error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};


/*
Guest Bookings
*/
export const getMyBookings = async (
  req,
  res
) => {
  try {
    const bookings =
      await Booking.find({
        guest: req.user._id,
      })
        .populate("property")
        .sort({
          createdAt: -1,
        });

    res.json(bookings);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


/*
Host Bookings
*/
export const getHostBookings = async (
  req,
  res
) => {
  try {
    const properties =
      await Accommodation.find({
        host: req.user._id,
      });

    const propertyIds =
      properties.map(
        (property) => property._id
      );

    const bookings =
      await Booking.find({
        property: {
          $in: propertyIds,
        },
      })
        .populate(
          "guest",
          "name email"
        )
        .populate(
          "property",
          "title city"
        )
        .sort({
          createdAt: -1,
        });

    res.json(bookings);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};


/*
Cancel Booking
*/
export const cancelBooking = async (
  req,
  res
) => {
  try {
    const booking =
      await Booking.findById(
        req.params.id
      );

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    // Only the guest who created
    // the booking can cancel it
    if (
      booking.guest.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Not authorized",
      });
    }

    if (
      booking.status === "Cancelled"
    ) {
      return res.status(400).json({
        message:
          "Booking is already cancelled.",
      });
    }

    booking.status = "Cancelled";

    await booking.save();

    res.json({
      message:
        "Booking cancelled successfully.",
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};