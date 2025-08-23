import { useEffect, useState, useMemo } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { initSupabase } from "../lib/auth"

export default function OnboardingForm() {
  const supabase = useMemo(() => initSupabase(), [])
  const navigate = useNavigate()
  const location = useLocation()

  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    dob: "",
    country: "",
    field: "",
    educationLevel: "",
    jobExperience: "",
  })

  // ✅ Get email from query params
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const email = params.get("email")
    if (email) {
      setFormData((prev) => ({ ...prev, email }))
    }
  }, [location])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    console.log("Submitted Data:", formData)

    // ✅ Insert into Supabase
    const { data, error } = await supabase.from("boardings").insert([
      {
        email: formData.email,
        Firstname: formData.firstName,
        Lastname: formData.lastName,
        DOB: formData.dob,
        Country: formData.country,
        Field: formData.field,
        EducationLevel: formData.educationLevel,
        JobExperience: formData.jobExperience,
      },
    ])

    if (error) {
      console.error("Error inserting data:", error.message)
      alert("Something went wrong. Please try again.")
    } else {
      console.log("Inserted:", data)
      navigate("/dashboard") // ✅ redirect after success
    }
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-50">
      <div className="w-full max-w-2xl bg-white p-8 rounded-2xl shadow-lg">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Onboarding Questions
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium">Email (Username)</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              readOnly
              className="w-full p-2 mt-1 border rounded-lg bg-gray-100 text-gray-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium">First Name</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                required
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Last Name</label>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                required
                className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium">Date of Birth</label>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              required
              className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
            />
          </div>

          <div>
            <label className="block text-sm font-medium">Country Looking for Job</label>
            <select
              name="country"
              value={formData.country}
              onChange={handleChange}
              required
              className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">Select Country</option>
              <option value="US">United States</option>
              <option value="CA">Canada</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Field of Interest</label>
            <select
              name="field"
              value={formData.field}
              onChange={handleChange}
              required
              className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">Select Field</option>
              <option>Marketing</option>
              <option>Consulting</option>
              <option>Finance</option>
              <option>Supply Chain</option>
              <option>Operation</option>
              <option>Investment Banking</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Education Level</label>
            <select
              name="educationLevel"
              value={formData.educationLevel}
              onChange={handleChange}
              required
              className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">Select Education</option>
              <option>Graduation</option>
              <option>Post Graduation (MBA/MSc)</option>
              <option>PhD</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium">Job Experience</label>
            <select
              name="jobExperience"
              value={formData.jobExperience}
              onChange={handleChange}
              required
              className="w-full p-2 mt-1 border rounded-lg focus:ring focus:ring-blue-300"
            >
              <option value="">Select Experience</option>
              <option>Fresher</option>
              <option>Less than 1 Year</option>
              <option>1-2 Years</option>
              <option>2-5 Years</option>
              <option>&gt;5 Years</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}
