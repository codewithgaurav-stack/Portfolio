import Certificate from "../models/Certificate.js";

// @desc    Get all certificates
// @route   GET /api/certificates
// @access  Public
export const getCertificates = async (req, res) => {
  try {
    const certificates = await Certificate.find().sort({ order: 1, createdAt: -1 });
    res.status(200).json(certificates);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch certificates", error: error.message });
  }
};

// @desc    Create a new certificate
// @route   POST /api/certificates
// @access  Private (Admin)
export const createCertificate = async (req, res) => {
  try {
    const {
      title,
      issuer,
      issueDate,
      credentialId,
      credentialUrl,
      description,
      order,
    } = req.body;

    if (!title || !issuer) {
      return res.status(400).json({ message: "Certificate title and issuer are required" });
    }

    const certificate = await Certificate.create({
      title: title.trim(),
      issuer: issuer.trim(),
      issueDate: (issueDate || "").trim(),
      credentialId: (credentialId || "").trim(),
      credentialUrl: (credentialUrl || "").trim(),
      description: (description || "").trim(),
      order: Number.isFinite(Number(order)) ? Number(order) : 0,
    });

    res.status(201).json(certificate);
  } catch (error) {
    res.status(400).json({ message: "Failed to create certificate", error: error.message });
  }
};

// @desc    Update an existing certificate
// @route   PUT /api/certificates/:id
// @access  Private (Admin)
export const updateCertificate = async (req, res) => {
  try {
    const existing = await Certificate.findById(req.params.id);
    if (!existing) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    const {
      title,
      issuer,
      issueDate,
      credentialId,
      credentialUrl,
      description,
      order,
    } = req.body;

    if (title !== undefined) existing.title = title.trim();
    if (issuer !== undefined) existing.issuer = issuer.trim();
    if (issueDate !== undefined) existing.issueDate = issueDate.trim();
    if (credentialId !== undefined) existing.credentialId = credentialId.trim();
    if (credentialUrl !== undefined) existing.credentialUrl = credentialUrl.trim();
    if (description !== undefined) existing.description = description.trim();
    if (order !== undefined && Number.isFinite(Number(order))) {
      existing.order = Number(order);
    }

    const updated = await existing.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: "Failed to update certificate", error: error.message });
  }
};

// @desc    Delete a certificate
// @route   DELETE /api/certificates/:id
// @access  Private (Admin)
export const deleteCertificate = async (req, res) => {
  try {
    const deleted = await Certificate.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: "Certificate not found" });
    }

    res.status(200).json({ message: "Certificate deleted", id: deleted._id });
  } catch (error) {
    res.status(400).json({ message: "Failed to delete certificate", error: error.message });
  }
};