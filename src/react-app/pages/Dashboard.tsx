import { useState, useEffect } from "react";
// import { Link, useNavigate, Navigate } from "react-router";
// import { useAuth } from "@getmocha/users-service/react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/react-app/components/ui/button";
import { Input } from "@/react-app/components/ui/input";
import { Label } from "@/react-app/components/ui/label";
import toast from "react-hot-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/react-app/components/ui/dialog";
import {
  Pencil,
  Plus,
  Users,
  LogOut,
  Clock,
  Lock
} from "lucide-react";
type CanvasType = {
  canvasId: string;
  name: string;
  createdAt: string;
  userId: string;
};

// Temporary mock data - will be replaced with real data from database




export default function DashboardPage() {
  const navigate = useNavigate();
  const [showNewCanvasDialog, setShowNewCanvasDialog] = useState(false);
  // const [canvases, setCanvases] = useState([]);
  const [canvases, setCanvases] = useState<CanvasType[]>([]);
  const [showJoinDialog, setShowJoinDialog] = useState(false);
  const [newCanvasName, setNewCanvasName] = useState("");
  const [newCanvasPassword, setNewCanvasPassword] = useState("");
  const [joinCanvasId, setJoinCanvasId] = useState("");
  const [joinCanvasPassword, setJoinCanvasPassword] = useState("");
  // const [userId, setUserId] = useState<string | null>(null);
  // const userId=localStorage.getItem("userId");

  

  // Redirect to login if not authenticated
useEffect(() => {
  const userId = window.localStorage.getItem("userId");

  console.log("Loaded userId:", userId);

  if (!userId) {
    console.log("❌ No userId → redirecting");
    navigate("/login");
    return;
  }

  // ✅ SAFE
  fetchCanvases(userId);

}, []);
const fetchCanvases = async (userId: string) => {
  try {
    console.log("Fetching canvases for:", userId);

    const res = await fetch(`http://localhost:5000/canvases/${userId}`);
    const data = await res.json();

    setCanvases(data);
  } catch (err) {
    console.error(err);
  }
};



const handleCreateCanvas = async () => {
  try{
  const userId = window.localStorage.getItem("userId");
  console.log("SendinguserId:", userId);
  if (!userId) {
    toast.error("User not authenticated");
    return;
  }

  console.log("Sending userId:", userId);

  
    const res = await fetch("http://localhost:5000/createCanvas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: newCanvasName,
        password: newCanvasPassword,
        userId: userId,
      }),
    });

    const data = await res.json();
    console.log("Create Canvas Response:", data);

    window.location.href = `/canvas/${data.canvasId}`;
  } catch (err) {
    console.error(err);
  }
};

const handleJoinCanvas = async () => {
  try {
    const response = await fetch("http://localhost:5000/joinCanvas", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        canvasId: joinCanvasId,
        password: joinCanvasPassword
      })
    });

    const data = await response.json();

    if (response.ok) {
      toast.success(`Joined canvas ${joinCanvasId} successfully!`);
      navigate(`/canvas/${joinCanvasId}`);
      setShowJoinDialog(false);
    } else {
      toast.error(data.message);
    }

  } catch (error: unknown) {
    if (error instanceof Error) {
      toast.error(error.message);
    } else {
      toast.error("An unknown error occurred while joining the canvas.");
    }
    console.error("Error joining canvas:", error);
  }
};

const handleLogout = () => {
  // localStorage.removeItem("user");
  navigate("/");
};

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
              <Pencil className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">CanvasFlow</span>
          </Link>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium hidden sm:inline">
  Welcome User
</span>
            </div>
            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="font-display font-bold text-3xl mb-2">
Welcome back, Creator!          </h1>
          <p className="text-muted-foreground">
            Create a new canvas or join an existing one to start collaborating.
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid sm:grid-cols-2 gap-4 mb-12">
          <button
            onClick={() => setShowNewCanvasDialog(true)}
            className="p-6 rounded-2xl border border-border bg-card hover:border-primary/50 hover:shadow-lg transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Plus className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-1">New Canvas</h3>
            <p className="text-sm text-muted-foreground">
              Create a fresh whiteboard and invite collaborators
            </p>
          </button>

          <button
            onClick={() => setShowJoinDialog(true)}
            className="p-6 rounded-2xl border border-border bg-card hover:border-accent/50 hover:shadow-lg transition-all text-left group"
          >
            <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Users className="w-6 h-6 text-white" />
            </div>
            <h3 className="font-display font-semibold text-lg mb-1">Join Canvas</h3>
            <p className="text-sm text-muted-foreground">
              Enter a canvas ID and password to collaborate
            </p>
          </button>
        </div>

        {/* Your Canvases */}
        <div>
          <h2 className="font-display font-semibold text-xl mb-4">Your Canvases</h2>
          
          {canvases.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded-2xl">
              <Pencil className="w-12 h-12 text-muted-foreground/50 mx-auto mb-4" />
              
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              
              {canvases.map((canvas) => (
                
                <Link
                key={canvas.canvasId}
                to={`/canvas/${canvas.canvasId}?name=${encodeURIComponent(canvas.name)}`}
                  className="p-5 rounded-xl border border-border bg-card hover:border-primary/50 hover:shadow-md transition-all group"
                >
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-display font-semibold group-hover:text-primary transition-colors">
                      {canvas.name || "Untitled Canvas"}
                    </h3>
                    {/* <p className="text-xs text-muted-foreground mt-2">
  {canvas.createdAt 
    ? new Date(canvas.createdAt).toLocaleDateString() 
    : "Recently created"}
</p> */}
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                      {canvas.canvasId}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      Online
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {new Date(canvas.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </main>

      {/* New Canvas Dialog */}
      <Dialog open={showNewCanvasDialog} onOpenChange={setShowNewCanvasDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Create New Canvas</DialogTitle>
            <DialogDescription>
              Give your canvas a name and set a password for collaborators.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="canvas-name">Canvas Name</Label>
              <Input
                id="canvas-name"
                placeholder="e.g., Team Brainstorm"
                value={newCanvasName}
                onChange={(e) => setNewCanvasName(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="canvas-password">Password</Label>
              <Input
                id="canvas-password"
                type="password"
                placeholder="Set a password for collaborators"
                value={newCanvasPassword}
                onChange={(e) => setNewCanvasPassword(e.target.value)}
              />
            </div>
            <Button
              onClick={handleCreateCanvas}
              disabled={!newCanvasName.trim()}
              className="w-full gradient-primary text-white"
            >
              Create Canvas
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Join Canvas Dialog */}
      <Dialog open={showJoinDialog} onOpenChange={setShowJoinDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Join Canvas</DialogTitle>
            <DialogDescription>
              Enter the canvas ID and password to join a collaboration.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label htmlFor="join-id">Canvas ID</Label>
              <Input
                id="join-id"
                placeholder="e.g., CNV001"
                value={joinCanvasId}
                onChange={(e) => setJoinCanvasId(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="join-password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="join-password"
                  type="password"
                  placeholder="Enter canvas password"
                  className="pl-10"
                  value={joinCanvasPassword}
                  onChange={(e) => setJoinCanvasPassword(e.target.value)}
                />
              </div>
            </div>
            <Button
              onClick={handleJoinCanvas}
              disabled={!joinCanvasId.trim() || !joinCanvasPassword.trim()}
              className="w-full gradient-accent text-white"
            >
              Join Canvas
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
