import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { MailIcon, LockIcon, ArrowRightIcon, User2Icon } from "lucide-react";
// import { api, setUser, type AuthUser } from "../api";
import { ThemeToggle } from "../theme";
import { useAuth } from "../context/AuthContext";
import api from "../api/axios";
import toast from "react-hot-toast";

export default function Login() {
  const [loginState, setLoginState] = useState(true);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { login, user } = useAuth();

  useEffect(() => {
    if (user) navigate("/dashboard");
  }, [user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await api.post(
        `/api/auth/${loginState ? "login" : "register"}`,
        {
          name,
          email,
          password,
        },
      );
      login(data, data.token);
      navigate("/dashboard");
    } catch (error: any) {
      toast.error(error.response?.data?.message || error?.message);
    } finally {
      setLoading(false);
    }

    // try {
    //     const user = await api<AuthUser>(loginState ? "/api/auth/login" : "/api/auth/register", {
    //         method: "POST",
    //         body: loginState ? { email, password } : { name, email, password },
    //     });
    //     setUser(user);
    //     navigate("/dashboard");
    // } catch (err: any) {
    //     setError(err.message);
    // } finally {
    //     setLoading(false);
    // }
    console.log("loginState", loginState);
  };

  return (
    <div className="relative min-h-screen bg-background text-fg flex items-center justify-center p-4 overflow-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none opacity-50" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-glow blur-[120px] rounded-full pointer-events-none" />
      <ThemeToggle className="absolute top-6 right-6" />

      <div className="relative w-full max-w-md animate-reveal">
        <div className="glass-panel rounded-3xl shadow-2xl p-8">
          <div className="flex flex-col items-center mb-8">
            <Link to="/" className="flex items-center gap-2.5">
              <img src="/logo.svg" alt="Logo" className="size-6.5" />
              <h1 className="text-2xl font-medium tracking-tight">Scheduler</h1>
            </Link>
            <p className="text-muted text-sm mt-1">Sign in to your Dashboard</p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-5 text-sm">
            {!loginState && (
              <div>
                <label className="block mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                  Name
                </label>
                <div className="relative">
                  <User2Icon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your name"
                    className="w-full pl-10 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 outline-none rounded-full text-fg placeholder:text-muted/70 transition-colors"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                Email
              </label>
              <div className="relative">
                <MailIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  required
                  placeholder="you@company.com"
                  className="w-full pl-10 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 outline-none rounded-full text-fg placeholder:text-muted/70 transition-colors"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>
            <div>
              <label className="block mb-2 text-xs font-semibold uppercase tracking-widest text-muted">
                Password
              </label>
              <div className="relative">
                <LockIcon className="size-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="password"
                  required
                  placeholder="********"
                  className="w-full pl-10 pr-4 py-3 bg-fg/5 border border-fg/10 focus:border-fg/30 outline-none rounded-full text-fg placeholder:text-muted/70 transition-colors"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 px-8 bg-inverse text-inverse-fg font-semibold rounded-full text-sm hover:opacity-85 transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                loginState ? (
                  "Signing in..."
                ) : (
                  "Creating account..."
                )
              ) : (
                <>
                  {loginState ? "Sign In" : "Sign Up"}{" "}
                  <ArrowRightIcon className="size-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-muted">
            {loginState ? (
              <>
                Don't have an account?{" "}
                <button
                  onClick={() => setLoginState(false)}
                  className="text-fg font-medium border-b border-fg/20 hover:border-fg transition-colors"
                >
                  Create one free
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setLoginState(true)}
                  className="text-fg font-medium border-b border-fg/20 hover:border-fg transition-colors"
                >
                  Sign In
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
