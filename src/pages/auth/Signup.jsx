import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import toast from "react-hot-toast";

import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";

import PasswordInput from "../../components/auth/PasswordInput";
import { validateEmail, validatePassword } from "../../utils/validators";
import { registerUser } from "../../services/authService";

function Signup() {

  const navigate = useNavigate();

  const [loading, setLoading] =
    useState(false);

  const [formData, setFormData] =
    useState({
      name: "",
      email: "",
      password: "",
    });

  const [errors, setErrors] =
    useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });

    setErrors({
      ...errors,
      [name]: "",
    });
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Full name is required.";
    }

    if (!formData.email) {
      newErrors.email = "Email is required.";
    } else if (!validateEmail(formData.email)) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.password) {
      newErrors.password = "Password is required.";
    } else if (!validatePassword(formData.password)) {
      newErrors.password = "Password must be at least 6 characters.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      setLoading(true);

      await new Promise((resolve) =>
        setTimeout(resolve, 1500)
      );

      registerUser({
        name: formData.name.trim(),
        email: formData.email,
        password: formData.password,
      });

      toast.success(
        "Account created successfully"
      );

      navigate("/");
    } catch (error) {
      toast.error(
        error?.message ||
          "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthCard>

      <AuthHeader
        title="Create Account"
        subtitle="Start managing productivity smarter"
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <Input
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
          />

          {errors.name && (
            <p className="mt-2 text-sm text-red-400">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <Input
            type="email"
            name="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />

          {errors.email && (
            <p className="mt-2 text-sm text-red-400">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <PasswordInput
            name="password"
            placeholder="Create password"
            value={formData.password}
            onChange={handleChange}
          />

          {errors.password && (
            <p className="mt-2 text-sm text-red-400">
              {errors.password}
            </p>
          )}
        </div>

        <Button
          className="w-full"
          disabled={loading}
        >
          {loading
            ? "Creating Account..."
            : "Create Account"}
        </Button>

      </form>

      <p className="mt-6 text-center text-sm text-zinc-400">

        Already have an account?

        <Link
          to="/"
          className="ml-1 text-indigo-400"
        >
          Login
        </Link>

      </p>

    </AuthCard>
  );
}

export default Signup;