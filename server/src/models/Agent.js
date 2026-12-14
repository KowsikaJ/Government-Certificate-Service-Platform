const mongoose = require('mongoose');

const agentSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    vleBadgeCode: { type: String, required: true, unique: true }, // e.g., PD-VLE-TN-409
    cscCenterName: { type: String, required: true },
    district: { type: String, required: true },
    taluk: { type: String, required: true },
    kycDocRef: { type: String, required: true }, // Tokenized Vault Reference
    policeClearanceRef: { type: String, required: true },
    verificationStatus: {
      type: String,
      enum: ['PENDING', 'VERIFIED', 'REJECTED', 'SUSPENDED'],
      default: 'PENDING',
    },
    rating: { type: Number, default: 4.8 },
    completedDockets: { type: Number, default: 0 },
    totalBrokerageEarned: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Agent', agentSchema);