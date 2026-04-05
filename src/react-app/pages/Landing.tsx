import { Link } from "react-router";
import { Button } from "@/react-app/components/ui/button";
import { Pencil, Users, History, Download, MessageSquare, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";



export default function LandingPage() {
  const navigate = useNavigate();
  return (
    
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Animated background shapes */}
      <BackgroundShapes />
      
      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-6 lg:px-12 py-6">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
            <Pencil className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">CanvasFlow</span>
        </div>
        <Link to="/login">
          <Button variant="outline" className="font-display font-medium">
            Sign In
          </Button>
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 px-6 lg:px-12 pt-12 lg:pt-24 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Introducing Time Replay</span>
            </div>
            <h1 className="font-display font-bold text-4xl sm:text-5xl lg:text-7xl mb-6 leading-tight">
              Create Together,{" "}
              <span className="text-gradient">In Real Time</span>
            </h1>
            <p className="text-muted-foreground text-lg lg:text-xl max-w-2xl mx-auto mb-10">
              The collaborative whiteboard that lets multiple users draw simultaneously, 
              chat in real-time, and replay your entire creative journey with our unique 
              Time Replay feature.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/login">
                <Button size="lg" className="gradient-primary font-display font-semibold text-white px-8 py-6 text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Get Started Free
                </Button>
              </Link>
              <Button size="lg"
               variant="outline" 
              onClick={() =>{
                 const demoId = `demo-${Date.now()}`;
navigate(`/canvas/${demoId}?demo=true`,{replace:true});}} 
className="font-display font-medium px-8 py-6 text-lg">
                Watch Demo
              </Button>
            </div>
          </div>

          {/* Preview Window */}
          <div className="relative max-w-4xl mx-auto">
            <div className="absolute inset-0 gradient-primary opacity-20 blur-3xl rounded-3xl" />
            <div className="relative glass rounded-2xl border border-border/50 p-2 shadow-2xl">
              <div className="bg-card rounded-xl overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  <div className="flex-1 text-center">
                    <span className="text-sm text-muted-foreground font-medium">Team Brainstorm Session</span>
                  </div>
                </div>
                <div className="relative h-64 lg:h-80 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
                  <CanvasPreview />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-display font-bold text-3xl lg:text-4xl mb-4">
              Everything You Need to Collaborate
            </h2>
            <p className="text-muted-foreground text-lg max-w-xl mx-auto">
              Powerful features designed for seamless team collaboration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon={<Users className="w-6 h-6" />}
              title="Real-Time Collaboration"
              description="Multiple users can draw on the same canvas simultaneously. See changes instantly as your team creates together."
            />
            <FeatureCard
              icon={<History className="w-6 h-6" />}
              title="Time Replay"
              description="Our unique feature lets you replay your entire whiteboard history. Watch your ideas evolve from start to finish."
              highlight
            />
            <FeatureCard
              icon={<MessageSquare className="w-6 h-6" />}
              title="Built-in Chat"
              description="Communicate with your team without leaving the canvas. Discuss ideas in real-time while you draw."
            />
            <FeatureCard
              icon={<Pencil className="w-6 h-6" />}
              title="Rich Drawing Tools"
              description="Pens, shapes, text, colors, and more. Everything you need to express your ideas visually."
            />
            <FeatureCard
              icon={<Download className="w-6 h-6" />}
              title="Export Anywhere"
              description="Download your creations as images. Share your work with anyone, anytime."
            />
            <FeatureCard
              icon={<Sparkles className="w-6 h-6" />}
              title="Secure & Private"
              description="Password-protected canvases ensure only invited collaborators can access your work."
            />
          </div>
        </div>
      </section>

      {/* Time Replay Highlight */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full gradient-accent text-white mb-6">
                <History className="w-4 h-4" />
                <span className="text-sm font-semibold">Unique Feature</span>
              </div>
              <h2 className="font-display font-bold text-3xl lg:text-5xl mb-6">
                Whiteboard Time Replay
              </h2>
              <p className="text-muted-foreground text-lg mb-8">
                Ever wished you could see how your team's ideas evolved? With Time Replay, 
                you can watch the entire history of your whiteboard unfold. Perfect for:
              </p>
              <ul className="space-y-4">
                {[
                  "Reviewing brainstorming sessions",
                  "Creating process tutorials",
                  "Analyzing team workflows",
                  "Capturing creative journeys"
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full gradient-accent flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative">
              <div className="absolute inset-0 gradient-accent opacity-20 blur-3xl rounded-3xl" />
              <div className="relative bg-card rounded-2xl border border-border p-6 shadow-xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                      <History className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold">Replay Controls</h4>
                    <p className="text-sm text-muted-foreground">Watch history unfold</p>
                  </div>
                </div>
                <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
                  <div className="h-full w-3/5 gradient-primary rounded-full" />
                </div>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>00:00</span>
                  <div className="flex gap-4">
                    <button className="hover:text-foreground transition-colors">⏮</button>
                    <button className="hover:text-foreground transition-colors">▶️</button>
                    <button className="hover:text-foreground transition-colors">⏭</button>
                  </div>
                  <span>05:32</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 lg:px-12 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative">
            <div className="absolute inset-0 gradient-primary opacity-10 blur-3xl rounded-3xl" />
            <div className="relative bg-card rounded-3xl border border-border p-12 shadow-xl">
              <h2 className="font-display font-bold text-3xl lg:text-4xl mb-4">
                Ready to Create Together?
              </h2>
              <p className="text-muted-foreground text-lg mb-8 max-w-lg mx-auto">
                Join thousands of teams who use CanvasFlow to bring their ideas to life.
              </p>
              <Link to="/login">
                <Button size="lg" className="gradient-primary font-display font-semibold text-white px-10 py-6 text-lg shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 transition-all">
                  Start Creating Now
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 lg:px-12 py-8 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 gradient-primary rounded-lg flex items-center justify-center">
              <Pencil className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold">CanvasFlow</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © 2026 CanvasFlow. Collaborate without limits.
          </p>
        </div>
      </footer>
    </div>
  );
}

function BackgroundShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute top-40 right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      
      {/* Geometric shapes */}
      <svg className="absolute top-32 right-1/4 w-16 h-16 text-primary/20 animate-pulse" viewBox="0 0 100 100">
        <rect x="10" y="10" width="80" height="80" fill="currentColor" transform="rotate(15 50 50)" />
      </svg>
      <svg className="absolute bottom-40 left-20 w-12 h-12 text-accent/30" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="40" fill="currentColor" />
      </svg>
      <svg className="absolute top-1/2 right-10 w-20 h-20 text-primary/15" viewBox="0 0 100 100">
        <polygon points="50,10 90,90 10,90" fill="currentColor" />
      </svg>
    </div>
  );
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  highlight = false 
}: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
  highlight?: boolean;
}) {
  return (
    <div className={`p-6 rounded-2xl border transition-all hover:shadow-lg ${
      highlight 
        ? "bg-gradient-to-br from-primary/10 to-accent/10 border-primary/20" 
        : "bg-card border-border hover:border-primary/30"
    }`}>
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
        highlight ? "gradient-primary text-white" : "bg-primary/10 text-primary"
      }`}>
        {icon}
      </div>
      <h3 className="font-display font-semibold text-lg mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}

function CanvasPreview() {
  return (
    <svg className="w-full h-full" viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice">
      {/* Grid pattern */}
      <defs>
        <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
          <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-slate-300 dark:text-slate-700" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#grid)" />
      
      {/* Sample drawings */}
      <path d="M 100 150 Q 200 100 300 180 T 500 150" stroke="hsl(255 85% 60%)" strokeWidth="4" fill="none" strokeLinecap="round" />
      <rect x="450" y="120" width="120" height="80" rx="8" fill="hsl(175 70% 45% / 0.3)" stroke="hsl(175 70% 45%)" strokeWidth="2" />
      <circle cx="650" cy="200" r="50" fill="hsl(280 75% 55% / 0.2)" stroke="hsl(280 75% 55%)" strokeWidth="2" />
      <text x="475" y="168" className="fill-foreground" fontSize="14" fontFamily="Space Grotesk">Ideas!</text>
      
      {/* User cursors */}
      <g transform="translate(250, 200)">
        <path d="M 0 0 L 12 16 L 5 16 L 5 24 L 0 24 Z" fill="hsl(255 85% 60%)" />
        <text x="16" y="20" fontSize="12" fill="hsl(255 85% 60%)" fontWeight="500"></text>
      </g>
      <g transform="translate(550, 150)">
        <path d="M 0 0 L 12 16 L 5 16 L 5 24 L 0 24 Z" fill="hsl(175 70% 45%)" />
        <text x="16" y="20" fontSize="12" fill="hsl(175 70% 45%)" fontWeight="500"></text>
      </g>
    </svg>
  );
}
