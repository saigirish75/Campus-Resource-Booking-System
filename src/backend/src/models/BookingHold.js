/**
 * BookingHold Model
 * Temporary lock on a resource/time window while user confirms booking.
 */

const mongoose = require('mongoose');

const bookingHoldSchema = new mongoose.Schema({
  resource_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Resource',
    required: true,
    index: true,
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true,
  },
  start_time: {
    type: Date,
    required: true,
  },
  end_time: {
    type: Date,
    required: true,
    validate: {
      validator: function validateEndTime(value) {
        return value > this.start_time;
      },
      message: 'End time must be after start time',
    },
  },
  expires_at: {
    type: Date,
    required: true,
    index: { expires: 0 },
  },
}, {
  timestamps: true,
});

bookingHoldSchema.index({ resource_id: 1, start_time: 1, end_time: 1 });

module.exports = mongoose.model('BookingHold', bookingHoldSchema);
