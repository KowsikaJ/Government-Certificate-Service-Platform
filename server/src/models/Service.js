const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true }, // e.g., CERT-INC-02
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['Civil Registry', 'Revenue & Income', 'Social Welfare', 'Identity & Tax'],
      required: true,
    },
    authority: { type: String, required: true },
    description: { type: String, required: true },
    requiredDocuments: [{ type: String, required: true }],
    statutoryFee: { type: Number, required: true },
    brokerageCharge: { type: Number, required: true },
    slaDays: { type: String, required: true },
    doorstepEligible: { type: Boolean, default: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Service', serviceSchema);