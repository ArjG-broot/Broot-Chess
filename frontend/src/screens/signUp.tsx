import { useNavigate } from "react-router-dom";
import { Trasition } from "../transition";
import axios from "axios";
import { useState } from "react";
import { useUserContext } from "../hooks/contextHook";

const SignUpPage = () => {
  const navigate = useNavigate();
  const { setUser, theme, setTheme } = useUserContext();
  const [registering, setRegistering] = useState(false);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [loading,setLoading]=useState(false)
  const [strength, setStrength] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [passwordType, setPasswordType] = useState<"password" | "text">(
    "password"
  );

  function calculateStrength(password: string): number {
    let score = 0;
    if (password.length >= 8) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;
    return score;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (name === "password") {
      setStrength(calculateStrength(value));
    }
  };

  function displayError(error: string) {
    setError(error);

    // Auto-clear error after 3 seconds (3000 ms)
    setTimeout(() => {
      setError(null);
    }, 3000);
    setRegistering(false);
    return;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setRegistering(true);
    const emailError = validateEmail(formData.email);
    if (emailError) {
      displayError(emailError);
      return;
    }

    try {
      const UserInput = await axios.post("/auth/signUp", formData);
      setUser(UserInput.data);

      console.log("SignUp response:", UserInput);
    } catch (err) {
      console.error("Auth check failed:", err);
      displayError("Username or Email Already exists..!!");
      setUser(null);
    }
    setRegistering(false);
  }

  async function handleGuest(e: React.MouseEvent<HTMLElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const guestInput = await axios.post("/auth/signUpGuest", {
        name: "Guest-" + Math.floor(Math.random() * 100000),
      });
      setUser(guestInput.data);
      console.log("response:", guestInput);
    } catch (error) {
      console.error("Guest signup failed:", error);
      displayError("Guest signup failed. Check that the local API and database are running.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle(e: React.MouseEvent<HTMLElement>) {
    e.preventDefault();
    const response = window.open(
      `${import.meta.env.VITE_API_BASE_URL}/auth/google`,
      "_self"
    );
    console.log("response", response);
  }

  function validateEmail(email: string): string | null {
    if (!email.trim()) return "Email is required";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return "Please enter a valid email address";

    return null; // No error
  }

  function handlePasswordType(e: React.MouseEvent<HTMLElement>) {
    e.preventDefault();
    setPasswordType(passwordType === "password" ? "text" : "password");
  }

  return (
    <div className="min-h-screen w-full relative">
      <button
        type="button"
        onClick={() => navigate("/")}
        aria-label="Back to landing page"
        className="ui-button ui-button--ghost ui-button--icon absolute top-4 left-4 z-10"
      >
        <img
          className={`size-5 ${theme ? "" : "invert"}`}
          src="/media/back.png"
          alt="back button"
        />
      </button>

      <div className="flex min-h-screen w-full bg-[url(/media/image.png)] bg-cover bg-no-repeat bg-center">
        <div className="relative flex w-full md:w-[50%] min-h-screen flex-col items-center justify-center bg-[var(--background)] px-6 py-12 text-[var(--foreground)]">
          <button
            type="button"
            onClick={() => setTheme(!theme)}
            aria-label={theme ? "Switch to dark theme" : "Switch to light theme"}
            className="ui-button ui-button--ghost ui-button--icon absolute top-4 right-4 z-10"
          >
            {theme ? (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
              </svg>
            ) : (
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
              >
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2" />
                <path d="M12 20v2" />
                <path d="m4.93 4.93 1.41 1.41" />
                <path d="m17.66 17.66 1.41 1.41" />
                <path d="M2 12h2" />
                <path d="M20 12h2" />
                <path d="m6.34 17.66-1.41 1.41" />
                <path d="m19.07 4.93-1.41 1.41" />
              </svg>
            )}
          </button>
          {error && (
            <div
              role="alert"
              className="ui-card absolute top-5 left-1/2 -translate-x-1/2 w-[calc(100%-3rem)] max-w-sm border-[var(--border-strong)] bg-[var(--surface-secondary)] px-4 py-2.5 text-center text-sm text-[var(--foreground)] shadow-[var(--shadow-md)]"
            >
              {error}
            </div>
          )}

          <div className="w-full max-w-sm flex flex-col">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="mb-4 flex size-12 items-center justify-center">
                <img
                  className={`h-10 w-5 ${theme ? "" : "invert"}`}
                  src="/media/Broot.png"
                  alt="BrootChess"
                />
              </div>
              <h1 className="text-2xl font-semibold tracking-tight text-[var(--foreground)]">
                Create your account
              </h1>
              <p className="mt-1.5 text-sm text-[var(--foreground-muted)]">
                Enter your details below to create your account.
              </p>
            </div>

            <div className="flex flex-col gap-3">
              <button
                type="button"
                onClick={(e) => handleGoogle(e)}
                className="ui-button ui-button--outline ui-button--lg w-full"
              >
                <img
                  className="size-4 shrink-0"
                  src="/media/google.png"
                  alt=""
                />
                <span>Sign up with Google</span>
              </button>

              <button
                type="button"
                onClick={(e) => handleGuest(e)}
                disabled={loading}
                className="ui-button ui-button--outline ui-button--lg w-full"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 shrink-0 text-[var(--foreground-muted)]"
                >
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <span>{loading ? "Signing up as Guest..." : "Continue as Guest"}</span>
              </button>
            </div>

            <div className="my-6 flex items-center gap-3">
              <hr className="ui-divider flex-1" />
              <span className="text-xs text-[var(--foreground-muted)]">
                Or continue with
              </span>
              <hr className="ui-divider flex-1" />
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="email"
                  className="text-sm font-medium text-[var(--foreground)]"
                >
                  Email
                </label>
                <input
                  className="ui-input w-full"
                  placeholder="you@example.com"
                  type="email"
                  name="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="username"
                  className="text-sm font-medium text-[var(--foreground)]"
                >
                  Username
                </label>
                <input
                  className="ui-input w-full"
                  placeholder="Choose a username"
                  type="text"
                  name="username"
                  id="username"
                  value={formData.username}
                  onChange={handleChange}
                  autoComplete="username"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-[var(--foreground)]"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    className="ui-input w-full pr-10"
                    placeholder="Create a password"
                    type={passwordType}
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={handlePasswordType}
                    aria-label={
                      passwordType === "password"
                        ? "Show password"
                        : "Hide password"
                    }
                    className="absolute right-2.5 flex items-center justify-center rounded p-1 text-[var(--foreground-muted)] hover:text-[var(--foreground)] cursor-pointer"
                  >
                    {passwordType === "password" ? (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4"
                      >
                        <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                        <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                        <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                        <line x1="2" x2="22" y1="2" y2="22" />
                      </svg>
                    ) : (
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="size-4"
                      >
                        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                        <circle cx="12" cy="12" r="3" />
                      </svg>
                    )}
                  </button>
                </div>

                {formData.password.length > 0 && (
                  <div className="mt-1 flex items-center gap-2">
                    <div className="grid flex-1 grid-cols-4 gap-1">
                      {[1, 2, 3, 4].map((level) => (
                        <div
                          key={level}
                          className={`h-1 rounded-full transition-colors duration-200 ${
                            strength >= level
                              ? "bg-[var(--foreground)]"
                              : "bg-[var(--surface-secondary)]"
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-xs text-[var(--foreground-muted)]">
                      {strength === 1 && "Weak"}
                      {strength === 2 && "Medium"}
                      {strength === 3 && "Strong"}
                      {strength === 4 && "Very strong"}
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={registering}
                className="ui-button ui-button--primary ui-button--lg mt-1 w-full"
              >
                {registering ? "Signing up..." : "Sign up"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[var(--foreground-muted)]">
              Already have an account?{" "}
              <button
                type="button"
                className="font-medium text-[var(--foreground)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                onClick={() => navigate("/login")}
              >
                Log in
              </button>
            </p>
          </div>
        </div>
        <div className="hidden md:flex md:w-[50%] min-h-screen bg-black/70" />
      </div>
    </div>
  );
};

export default Trasition(SignUpPage);
