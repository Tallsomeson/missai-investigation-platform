import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useToast } from "@/components/ui/use-toast";
import backend from "~backend/client";
import { Eye, EyeOff, Loader2 } from "lucide-react";

const SignInPage: React.FC = () => {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate("/app/dashboard");
    }
  }, [isAuthenticated, navigate]);

  const { toast } = useToast();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      // We find user by listing and matching email (simple auth flow)
      const res = await backend.cases.list({ isPublic: "false" } as any);
      // Try to find by email via users service - we'll directly call register if user doesn't exist
      // For sign in, we try to get any stored user with this email
      const stored = localStorage.getItem("missai_user");
      if (stored) {
        const u = JSON.parse(stored);
        if (u.email === email) {
          login(u);
          navigate("/app/dashboard");
          return;
        }
      }
      toast({ title: "Account not found", description: "Please sign up first.", variant: "destructive" });
    } catch (err) {
      console.error(err);
      toast({ title: "Sign in failed", description: "Please try again.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4"
      style={{ background: "#0F1A14" }}
    >
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <Link to="/">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4"
              style={{ background: "#E8C547", color: "#0F1A14" }}
            >
              M
            </div>
          </Link>
          <h1
            className="text-3xl font-bold"
            style={{ fontFamily: "DM Serif Display, serif", color: "#F5F0E8" }}
          >
            Welcome back
          </h1>
          <p className="mt-2" style={{ color: "#D4CFC8" }}>Sign in to Missai</p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-2xl p-8 space-y-5"
          style={{ background: "#1A3A2A", border: "1px solid #2A4A35" }}
        >
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>
              Email address
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl outline-none text-sm"
              style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block" style={{ color: "#D4CFC8" }}>
              Password
            </label>
            <div className="relative">
              <input
                type={showPass ? "text" : "password"}
                className="w-full px-4 py-3 rounded-xl outline-none text-sm pr-10"
                style={{ background: "#0F1A14", border: "1px solid #2A4A35", color: "#F5F0E8" }}
                placeholder="••••••••"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2"
                style={{ color: "#D4CFC8" }}
              >
                {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all"
            style={{ background: "#E8C547", color: "#0F1A14" }}
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            Sign In
          </button>
        </form>

        <p className="text-center text-sm" style={{ color: "#D4CFC8" }}>
          Don't have an account?{" "}
          <Link to="/auth/signup" style={{ color: "#E8C547" }}>
            Sign up free
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
