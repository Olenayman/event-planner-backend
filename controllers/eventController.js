const Event = require('../models/Event');
const Joi = require('joi');

const eventSchema = Joi.object({
    title: Joi.string().required(),
    date: Joi.date().required(),
    location: Joi.string().required(),
    description: Joi.string().required(),
});

// Public: Get all events (with filter)
exports.getAllEvents = async (req, res) => {
    try {
        const { location } = req.query;
        let query = {};
        if (location) {
            // Case-insensitive regex search
            query.location = { $regex: location, $options: 'i' };
        }
        const events = await Event.find(query);
        res.json(events);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


exports.getEventById = async (req, res) => {
    try {
        const event = await Event.findById(req.params.id);
        if (!event) return res.status(404).json({ message: 'Event not found' });
        res.json(event);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


// Admin: Create Event
exports.createEvent = async (req, res) => {
    try {
        const { error } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const newEvent = new Event(req.body);
        const savedEvent = await newEvent.save();
        res.status(201).json(savedEvent);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin: Update Event
exports.updateEvent = async (req, res) => {
    try {
        const { error } = eventSchema.validate(req.body);
        if (error) return res.status(400).json({ message: error.details[0].message });

        const updatedEvent = await Event.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        if (!updatedEvent) return res.status(404).json({ message: 'Event not found' });
        res.json(updatedEvent);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Admin: Delete Event
exports.deleteEvent = async (req, res) => {
    try {
        const deletedEvent = await Event.findByIdAndDelete(req.params.id);
        if (!deletedEvent) return res.status(404).json({ message: 'Event not found' });
        res.json({ message: 'Event deleted successfully' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
