import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Form() {
  const navigate = useNavigate();

  const [data, setData] = useState({
   photo: "",  
    name: "",
    email: "",
    summary: "",
    skills: "",
    experience: "",
    projects: "",
    education: "",
    certifications: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };
 const handleImageUpload = (e) => {
  const file = e.target.files[0];

  if (file) {
    const reader = new FileReader();
    reader.onloadend = () => {
      setData({ ...data, photo: reader.result });
    };
    reader.readAsDataURL(file);
  }
};



  const validate = () => {
    let newErrors = {};
    if (!data.name.trim()) newErrors.name = "Name is required";
    if (!data.email.trim()) newErrors.email = "Email is required";
    if (!data.skills.trim()) newErrors.skills = "Skills are required";
    if (!data.education.trim()) newErrors.education = "Education is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (validate()) {
      navigate("/templates", { state: data });
    }
  };

  return (
    <div className="container">
      <h2>Enter Resume Details</h2>
      <label>Profile Picture (Optional)</label>
    <input
      type="file"
      accept="image/*"
      onChange={handleImageUpload}
    />

      <input name="name" placeholder="Full Name" onChange={handleChange} />
      {errors.name && <span className="error">{errors.name}</span>}

      <input name="email" placeholder="Email" onChange={handleChange} />
      {errors.email && <span className="error">{errors.email}</span>}

      <textarea name="summary" placeholder="Professional Summary (Optional)" onChange={handleChange} />
      <textarea name="skills" placeholder="Skills" onChange={handleChange} />
      {errors.skills && <span className="error">{errors.skills}</span>}

      <textarea name="experience" placeholder="Experience (Optional)" onChange={handleChange} />
      <textarea name="projects" placeholder="Projects (Optional)" onChange={handleChange} />

      <textarea name="education" placeholder="Education" onChange={handleChange} />
      {errors.education && <span className="error">{errors.education}</span>}

      <textarea name="certifications" placeholder="Certifications (Optional)" onChange={handleChange} />

      <button onClick={handleSubmit}>→ Select Template</button>
    </div>
  );
}

export default Form;
