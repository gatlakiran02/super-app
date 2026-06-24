import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStore } from "../store/useStore";

const Register = () => {
  const setUser = useStore((state) => state.setUser);
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    username: "",
    email: "",
    mobile: "",
    agree: false
  });

  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const tempErrors = {};
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phonePattern = /^\d{10}$/;

    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.username.trim()) tempErrors.username = "Username is required";
    if (!emailPattern.test(formData.email)) tempErrors.email = "Invalid email address";
    if (!phonePattern.test(formData.mobile)) tempErrors.mobile = "Invalid mobile number (10 digits)";
    if (!formData.agree) tempErrors.agree = "Check this box if you want to proceed";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleFormSubmission = (event) => {
    event.preventDefault();
    if (validateForm()) {
      setUser(formData);
      navigate("/categories");
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-black">
      {/* Left Decoration Panel */}
      <div className="hidden lg:flex w-1/2 relative">
        <img 
          src="https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1925&auto=format&fit=crop" 
          alt="Art" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30 backdrop-blur-sm" />
        <div className="absolute bottom-16 left-12 z-10">
          <h1 className="text-6xl font-black text-white leading-tight">Discover new things on Superapp</h1>
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-24 overflow-y-auto">
        <div className="w-full max-w-md space-y-8 animate-fade-in">
          <div className="text-center">
            <h2 className="text-[#72DB73] text-4xl font-['Single_Day'] mb-2">Super app</h2>
            <p className="text-white/60">Create your new account</p>
          </div>

          <form onSubmit={handleFormSubmission} className="flex flex-col gap-4">
            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Name"
                className={errors.name ? "ring-2 ring-secondary" : ""}
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>

            <div className="flex flex-col">
              <input
                type="text"
                placeholder="UserName"
                className={errors.username ? "ring-2 ring-secondary" : ""}
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              />
              {errors.username && <span className="error-text">{errors.username}</span>}
            </div>

            <div className="flex flex-col">
              <input
                type="email"
                placeholder="Email"
                className={errors.email ? "ring-2 ring-secondary" : ""}
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
              {errors.email && <span className="error-text">{errors.email}</span>}
            </div>

            <div className="flex flex-col">
              <input
                type="text"
                placeholder="Mobile"
                className={errors.mobile ? "ring-2 ring-secondary" : ""}
                value={formData.mobile}
                onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
              />
              {errors.mobile && <span className="error-text">{errors.mobile}</span>}
            </div>

            <div className="flex flex-col">
              <label className="flex items-start gap-3 cursor-pointer text-sm text-white/50">
                <input
                  type="checkbox"
                  className="mt-1 w-4 h-4 rounded border-none bg-[#292929] focus:ring-primary"
                  checked={formData.agree}
                  onChange={(e) => setFormData({ ...formData, agree: e.target.checked })}
                />
                <span className="leading-tight">
                  Share my registration data with Superapp
                </span>
              </label>
              {errors.agree && <span className="error-text">{errors.agree}</span>}
            </div>

            <button 
              type="submit"
              className="mt-4 bg-[#72DB73] text-white font-bold py-3 rounded-full hover:bg-[#5bb85c] transition-colors"
            >
              SIGN UP
            </button>
          </form>

          <div className="text-white/40 text-xs text-balance">
            By clicking on Sign up, you agree to Superapp <span className="text-[#72DB73] cursor-pointer">Terms and Conditions of Use</span>
          </div>
          <div className="text-white/40 text-xs text-balance">
            To learn more about how Superapp collects, uses, shares and protects your personal data please head Superapp <span className="text-[#72DB73] cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
