const Job = require("../models/jobSchema");

async function createJob(req, res) {
  try {
    const { title, description, location, company, salary, jobType, closingDate, requirements, category } = req.body;

    if (!title || !description || !company || !category) {
      return res.status(400).json({ success: false, message: "Title, description, company, and category are required." });
    }

    const newJob = await Job.create({
      title,
      description,
      location,
      company,
      salary,
      jobType,
      closingDate,
      requirements,
      category
    });

    return res.status(201).json({ success: true, message: "Job created successfully", job: newJob });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
}

async function getAllJobs(req, res) {
  try {
    const { category, location, jobType, search } = req.query;
    let filter = { isActive: true };

    if (category) filter.category = category;
    if (location) filter.location = { $regex: location, $options: "i" };
    if (jobType) filter.jobType = jobType;
    if (search) filter.title = { $regex: search, $options: "i" };

    const jobs = await Job.find(filter).populate("category", "name description");
    return res.status(200).json({ success: true, jobs });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
}

async function getJobById(req, res) {
  try {
    const job = await Job.findById(req.params.id).populate("category", "name description");
    if (!job) return res.status(404).json({ success: false, message: "Job not found" });

    return res.status(200).json({ success: true, job });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
}

async function updateJob(req, res) {
  try {
    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedJob) return res.status(404).json({ success: false, message: "Job not found" });

    return res.status(200).json({ success: true, message: "Job updated successfully", job: updatedJob });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
}

async function deleteJob(req, res) {
  try {
    const deletedJob = await Job.findByIdAndDelete(req.params.id);
    if (!deletedJob) return res.status(404).json({ success: false, message: "Job not found" });

    return res.status(200).json({ success: true, message: "Job deleted successfully" });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal server error", error: error.message });
  }
}

module.exports = {
  createJob,
  getAllJobs,
  getJobById,
  updateJob,
  deleteJob
};
