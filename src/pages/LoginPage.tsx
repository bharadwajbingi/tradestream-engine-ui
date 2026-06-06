import { useState } from "react";
import { motion } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import { Card } from "../app/components/ui/card";
import { Button } from "../app/components/ui/button";
import { Input } from "../app/components/ui/input";
import { Label } from "../app/components/ui/label";
import { ShieldCheck, Sparkles, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { authService } from "../services/authService";
import { useAuthStore } from "../store/authStore";

const BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:8080";

const cardVariants = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function LoginPage() {
  const navigate = useNavigate();
  const { setToken } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const handleGoogleLogin = () => {
    setIsRedirecting(true);
    toast.loading("Redirecting to Google Secure Login...");
    window.location.href = `${BASE_URL}/oauth2/authorization/google`;
  };

  const handleLocalLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password) {
      toast.error("Please enter both email and password");
      return;
    }

    setIsLoading(true);
    const toastId = toast.loading("Authenticating credentials...");
    try {
      const token = await authService.login(email.trim(), password);

      // Decode user email and name from the JWT token payload
      const base64Url = token.split(".")[1];
      const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
      const payload = JSON.parse(window.atob(base64));
      const userEmail = payload.sub || payload.email || email.trim();
      const userName = payload.name || null;

      // Set auth state
      setToken(token, userEmail, userName);

      toast.success(`Welcome back, ${userName || userEmail}!`, { id: toastId });

      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err: any) {
      console.error("Login failed", err);
      // Backend may return 401/403 which redirects to /login inside axios interceptor,
      // but let's handle the direct error display if interceptor didn't interrupt
      const msg = err.response?.data?.message || "Invalid email or password";
      toast.error(msg, { id: toastId });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 relative overflow-hidden">
      {/* Premium background styling */}
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-500/5 rounded-full blur-3xl" />

      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      <motion.div
        variants={cardVariants}
        initial="initial"
        animate="animate"
        className="relative z-10 w-full max-w-md"
      >
        {/* Sleek outer glowing effect */}
        <div className="absolute -inset-1.5 bg-gradient-to-r from-primary to-purple-600 rounded-3xl blur-xl opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200" />

        <Card className="w-full p-8 rounded-3xl border border-border/80 bg-card/60 backdrop-blur-2xl shadow-2xl relative">
          <div className="mb-6 text-center flex flex-col items-center">
            {/* Animated modern logo container */}
            <Link
              to="/"
              className="flex flex-col items-center group cursor-pointer"
            >
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-primary to-purple-500 flex items-center justify-center text-primary-foreground mb-4 shadow-lg shadow-primary/20 relative transition-transform duration-300 group-hover:scale-105"
              >
                <ShieldCheck className="h-8 w-8 text-white" />
                <div className="absolute -top-1 -right-1 h-3.5 w-3.5 bg-emerald-500 rounded-full border-2 border-card flex items-center justify-center">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                </div>
              </motion.div>

              <h1 className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-foreground via-foreground/90 to-muted-foreground bg-clip-text text-transparent group-hover:text-primary transition-colors">
                TradeStream Engine
              </h1>
            </Link>
            <p className="text-xs text-muted-foreground mt-2 max-w-[280px] leading-relaxed">
              Decentralized high-volume trade processing & transaction integrity suite
            </p>
          </div>

          <form onSubmit={handleLocalLogin} className="space-y-4">
            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-xs font-semibold text-muted-foreground">
                Corporate Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-10 rounded-xl bg-muted/30 border-border/60 focus:border-primary"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <Label htmlFor="password" className="text-xs font-semibold text-muted-foreground">
                  Password
                </Label>
              </div>
              <Input
                id="password"
                type="password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="h-10 rounded-xl bg-muted/30 border-border/60 focus:border-primary"
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || isRedirecting}
              className="w-full h-10 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-xl text-sm transition-all shadow-md mt-2 flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                <span>Sign In</span>
              )}
            </Button>
          </form>

          <div className="my-5 flex items-center justify-center gap-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/40">
            <span className="h-[1px] flex-grow bg-border/40" />
            <span>or secure connect via</span>
            <span className="h-[1px] flex-grow bg-border/40" />
          </div>

          <motion.div
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <Button
              onClick={handleGoogleLogin}
              disabled={isLoading || isRedirecting}
              className="w-full h-10 bg-white hover:bg-slate-50 text-slate-900 border border-slate-200 transition-all font-semibold rounded-xl text-xs flex items-center justify-center shadow-sm relative overflow-hidden group hover:border-slate-300"
            >
              {isRedirecting ? (
                <div className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 text-slate-700 animate-spin" />
                  <span>Redirecting...</span>
                </div>
              ) : (
                <>
                  <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                    <path
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                      fill="#FBBC05"
                    />
                    <path
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                      fill="#EA4335"
                    />
                  </svg>
                  <span>Google Workspace Single Sign-On</span>
                </>
              )}
            </Button>
          </motion.div>

          <div className="mt-6 text-center text-xs text-muted-foreground/80">
            Don't have a local account?{" "}
            <Link to="/signup" className="text-primary hover:text-primary/80 font-bold underline transition-colors">
              Register here
            </Link>
          </div>

          <div className="mt-6 text-center text-[10px] text-muted-foreground/40 flex items-center justify-center gap-1">
            <Sparkles className="h-3 w-3 text-purple-400" />
            <span>Dual-mode cryptographic identity assurance gate</span>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}

