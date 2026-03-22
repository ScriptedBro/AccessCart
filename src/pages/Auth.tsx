/**
 * Auth Page — Login / Sign Up toggle.
 * Accessibility: Labeled inputs, visible validation errors linked via
 * aria-describedby, password visibility toggle with accessible name,
 * proper form semantics.
 */
import { useState } from "react";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FormInput } from "@/components/FormInput";

type Mode = "login" | "signup";

export default function Auth() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (mode === "signup" && !name.trim()) newErrors.name = "Name is required";
    if (!email.trim()) newErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) newErrors.email = "Enter a valid email";
    if (!password.trim()) newErrors.password = "Password is required";
    else if (password.length < 8) newErrors.password = "Password must be at least 8 characters";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstField = Object.keys(newErrors)[0];
      document.getElementById(firstField)?.focus();
      return;
    }

    // Demo — show success message
    setSuccessMessage(
      mode === "login"
        ? "Login successful! (This is a demo — no actual authentication occurred.)"
        : "Account created! (This is a demo — no actual account was created.)"
    );
  };

  const toggleMode = () => {
    setMode((m) => (m === "login" ? "signup" : "login"));
    setErrors({});
    setSuccessMessage("");
  };

  return (
    <div className="mx-auto max-w-md px-4 py-16 sm:py-20">
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-foreground">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="text-muted-foreground mt-2 text-sm">
          {mode === "login"
            ? "Sign in to access your account and orders."
            : "Join us to start shopping and track your orders."}
        </p>
      </div>

      {successMessage && (
        <div role="alert" className="rounded-lg border border-[hsl(var(--success))]/30 bg-[hsl(var(--success))]/5 p-4 mb-6">
          <p className="text-sm text-[hsl(var(--success))] font-medium">{successMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="rounded-lg border border-border bg-card p-6 space-y-4">
        {mode === "signup" && (
          <FormInput
            id="name"
            label="Full Name"
            value={name}
            onChange={setName}
            error={errors.name}
            required
            autoComplete="name"
          />
        )}

        <FormInput
          id="email"
          label="Email"
          type="email"
          value={email}
          onChange={setEmail}
          error={errors.email}
          required
          autoComplete="email"
        />

        {/* Password with visibility toggle */}
        <div className="space-y-1.5">
          <label htmlFor="password" className="text-sm font-medium leading-none">
            Password<span className="text-destructive ml-0.5" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete={mode === "login" ? "current-password" : "new-password"}
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className={`flex h-10 w-full rounded-md border bg-background px-3 py-2 pr-10 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                errors.password ? "border-destructive" : "border-input"
              }`}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground transition-colors"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="text-sm text-destructive" role="alert">
              {errors.password}
            </p>
          )}
        </div>

        <Button type="submit" size="lg" className="w-full active:scale-[0.97]">
          {mode === "login" ? "Sign In" : "Create Account"}
        </Button>
      </form>

      <p className="text-center text-sm text-muted-foreground mt-6">
        {mode === "login" ? "Don't have an account?" : "Already have an account?"}{" "}
        <button
          onClick={toggleMode}
          className="text-primary font-medium hover:underline focus-visible:underline"
        >
          {mode === "login" ? "Sign up" : "Sign in"}
        </button>
      </p>

      <p className="text-center text-xs text-muted-foreground mt-4">
        <Link to="/" className="hover:underline">Back to home</Link>
      </p>
    </div>
  );
}
