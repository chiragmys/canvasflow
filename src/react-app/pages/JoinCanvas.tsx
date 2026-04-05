import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import { Pencil, ArrowLeft, Lock, Hash } from "lucide-react";

export default function JoinCanvasPage() {
  const navigate = useNavigate();
  const [canvasId, setCanvasId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleJoin = () => {
    if (!canvasId.trim() || !password.trim()) {
      setError("Please enter both canvas ID and password");
      return;
    }

    // TODO: Verify credentials against database
    // For now, navigate directly
    navigate(`/canvas/${canvasId.trim().toUpperCase()}`);
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden flex items-center justify-center">
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      {/* Back to home */}
      <Link
        to="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back</span>
      </Link>

      {/* Join Card */}
      <div className="relative z-10 w-full max-w-md px-6">
        <div className="glass rounded-3xl border border-border/50 p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 gradient-accent rounded-2xl flex items-center justify-center mb-4">
              <Pencil className="w-8 h-8 text-white" />
            </div>
            <h1 className="font-display font-bold text-2xl">Join a Canvas</h1>
            <p className="text-muted-foreground text-center mt-2">
              Enter the canvas ID and password to start collaborating
            </p>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="canvas-id">Canvas ID</Label>
              <div className="relative">
                <Hash className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="canvas-id"
                  placeholder="e.g., CNV001"
                  className="pl-10 uppercase"
                  value={canvasId}
                  onChange={(e) => {
                    setCanvasId(e.target.value);
                    setError("");
                  }}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter canvas password"
                  className="pl-10"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setError("");
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleJoin()}
                />
              </div>
            </div>

            {error && (
              <p className="text-sm text-destructive text-center">{error}</p>
            )}

            <Button
              onClick={handleJoin}
              className="w-full py-6 text-lg font-display gradient-accent text-white"
            >
              Join Canvas
            </Button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Sign in option */}
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-3">
              Want to create your own canvases?
            </p>
            <Link to="/login">
              <Button variant="outline" className="w-full py-5 font-display">
                Sign in to CanvasFlow
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
