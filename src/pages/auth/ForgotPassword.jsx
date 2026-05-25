import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

import AuthCard from "../../components/auth/AuthCard";
import AuthHeader from "../../components/auth/AuthHeader";

import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { validateEmail } from "../../utils/validators";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required.");
      return;
    }

    if (!validateEmail(email)) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    toast.success(
      "If this email exists, reset instructions have been sent."
    );
    setEmail("");
  };

  return (
    <AuthCard>

      <AuthHeader
        title="Forgot Password"
        subtitle="We’ll send reset instructions to your email"
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-5"
      >

        <div>
          <Input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />

          {error && (
            <p className="mt-2 text-sm text-red-400">
              {error}
            </p>
          )}
        </div>

        <Button className="w-full">
          Send Reset Link
        </Button>

      </form>

      <p className="mt-6 text-center text-sm text-zinc-400">

        Remember password?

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

export default ForgotPassword;