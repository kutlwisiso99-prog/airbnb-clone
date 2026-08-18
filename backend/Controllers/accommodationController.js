import Accommodation from "../models/Accommodation.js";

/*
Create Accommodation
*/

export const createAccommodation = async (
  req,
  res
) => {
  try {
    console.log("Body:", req.body);
    console.log("Files:", req.files);

    const images = req.files
  ? req.files.map(file => file.path)
  : [];

    const accommodation =
      await Accommodation.create({
        ...req.body, images,
        host: req.user._id,
      });

    res.status(201).json(accommodation);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

/*
Get All
*/

export const getAccommodations =
  async (req, res) => {
    try {
      const accommodations =
        await Accommodation.find().populate(
          "host",
          "firstName lastName email"
        );

      res.json(accommodations);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

/*
Get One
*/

export const getAccommodation =
  async (req, res) => {
    try {
      const accommodation =
        await Accommodation.findById(
          req.params.id
        ).populate(
          "host",
          "firstName lastName email"
        );

      if (!accommodation) {
        return res.status(404).json({
          message: "Accommodation not found",
        });
      }

      res.json(accommodation);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

/*
Update
*/

export const updateAccommodation =
  async (req, res) => {
    try {
      const accommodation =
        await Accommodation.findById(
          req.params.id
        );

      if (!accommodation) {
        return res.status(404).json({
          message: "Accommodation not found",
        });
      }

      if (
        accommodation.host.toString() !==
        req.user._id.toString()
      ) {
        return res.status(401).json({
          message: "Not authorized",
        });
      }

      const updated =
        await Accommodation.findByIdAndUpdate(
          req.params.id,
          req.body,
          {
            new: true,
          }
        );

      res.json(updated);
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

/*
Delete
*/

export const deleteAccommodation =
  async (req, res) => {
    try {
      const accommodation =
        await Accommodation.findById(
          req.params.id
        );

      if (!accommodation) {
        return res.status(404).json({
          message: "Accommodation not found",
        });
      }

      if (
        accommodation.host.toString() !==
        req.user._id.toString()
      ) {
        return res.status(401).json({
          message: "Not authorized",
        });
      }

      await accommodation.deleteOne();

      res.json({
        message: "Accommodation deleted",
      });
    } catch (error) {
      res.status(500).json({
        message: error.message,
      });
    }
  };

  export const getMyAccommodations = async (req, res) => {
  try {
    const accommodations = await Accommodation.find({
      host: req.user._id,
    }).sort({ createdAt: -1 });

    res.status(200).json(accommodations);
  } catch (error) {
    console.error(
      "Get my accommodations error:",
      error
    );

    res.status(500).json({
      message: "Server Error",
    });
  }
};