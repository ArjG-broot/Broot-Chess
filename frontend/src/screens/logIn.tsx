import { useNavigate } from "react-router-dom";
import { Trasition } from "../transition";
import axios from "axios";
import { useState } from "react";
import { useUserContext } from "../hooks/contextHook";

const LogInPage = () => {
  const navigate = useNavigate();
  const { setUser, theme, setTheme } = useUserContext();
  const [registering, setRegistering] = useState(false);
  const [loading, setLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);
  const [passwordType, setPasswordType] = useState<"password" | "text">(
    "password"
  );

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegistering(true);
    const emailError = validateEmail(formData.email);
    if (emailError) {
      displayError(emailError);
      return;
    }

    try {
      const response = await axios.post("/auth/login", formData);
      setUser(response.data);

      console.log("Login successful:", response.data);
    } catch (error) {
      displayError("Login Failed ..!! Please check your entries!");
      console.error("Login failed:", error);
    }
    setRegistering(false);
  };

  async function handleGuest(e: React.MouseEvent<HTMLElement>) {
    e.preventDefault();
    setLoading(true);
    try {
      const guestInput = await axios.post("/auth/signUpGuest", {
        name: "Guest123",
      });
      setUser(guestInput.data);
      console.log("response:", guestInput);
    } catch (error) {
      console.error("Guest login failed:", error);
      setError("Guest login failed. Check that the local API and database are running.");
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

      <div className="flex min-h-screen w-full bg-[url(/media/image.png)] bg-cover bg-center bg-no-repeat">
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
                Login to your account
              </h1>
              <p className="mt-1.5 text-sm text-[var(--foreground-muted)]">
                Enter your email below to login to your account.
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
                <span>Login with Google</span>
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
                <span>{loading ? "Signing in as Guest..." : "Continue as Guest"}</span>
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
                  htmlFor="password"
                  className="text-sm font-medium text-[var(--foreground)]"
                >
                  Password
                </label>
                <div className="relative flex items-center">
                  <input
                    className="ui-input w-full pr-10"
                    placeholder="Enter your password"
                    type={passwordType}
                    name="password"
                    id="password"
                    value={formData.password}
                    onChange={handleChange}
                    autoComplete="current-password"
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
              </div>

              <button
                type="submit"
                disabled={registering}
                className="ui-button ui-button--primary ui-button--lg mt-1 w-full"
              >
                {registering ? "Logging in..." : "Log in"}
              </button>
            </form>

            <p className="mt-6 text-center text-sm text-[var(--foreground-muted)]">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                className="font-medium text-[var(--foreground)] underline underline-offset-4 hover:opacity-80 cursor-pointer"
                onClick={() => navigate("/signUp")}
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
        <div className="hidden md:flex md:w-[50%] min-h-screen bg-black/70" />
      </div>
    </div>
  );
};

export default Trasition(LogInPage);
