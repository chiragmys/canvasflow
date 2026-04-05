import { useState, useRef, useEffect, useCallback} from "react";
import { useParams,  Link } from "react-router-dom";
import { Button } from "@/react-app/components/ui/button";
import { Socket } from "socket.io-client";
import toast from "react-hot-toast";
import { useLocation } from "react-router-dom";
import {
  Pencil,
  Square,
  Circle,
  Type,
  Eraser,
  Undo,
  Redo,
  Download,
  MessageSquare,
  History,
  Play,
  Pause,
  Users,
  ChevronLeft,
  Minus,

  X,
  Send,
} from "lucide-react";
import { io } from "socket.io-client"




type Tool = "pen" | "rectangle" | "circle" | "text" | "eraser";
type DrawAction = {
  id: string;
  type: Tool;
  points?: { x: number; y: number }[];
  startX?: number;
  startY?: number;
  endX?: number;
  endY?: number;
  text?: string;
  color: string;
  strokeWidth: number;
  timestamp: number;
  user: string;
};

const COLORS = [
  "#1e1e1e",
  "#6366f1",
  "#8b5cf6",
  "#06b6d4",
  "#10b981",
  "#f59e0b",
  "#ef4444",
  "#ec4899",
];

const STROKE_WIDTHS = [2, 4, 6, 8, 12];


export default function CanvasPage() {
  const location = useLocation();
  const [onlineUsers, setOnlineUsers] = useState(1)
  // const [showChat,setShowChat] = useState(false)
// const [showReplay,setShowReplay] = useState(false)
  // const [searchParams] = useSearchParams();
  // const canvasName = searchParams.get("name") || "Untitled Canvas";
  
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [tool, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("#6366f1");
  const [strokeWidth, setStrokeWidth] = useState(4);
  const [actions, setActions] = useState<DrawAction[]>([]);
  const [currentAction, setCurrentAction] = useState<DrawAction | null>(null);
  const [undoneActions, setUndoneActions] = useState<DrawAction[]>([]);
  const [showChat, setShowChat] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ user: string; text: string; time: Date }[]>([
    { user: "System", text: "Welcome to the canvas! Start drawing.", time: new Date() },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [isReplaying, setIsReplaying] = useState(false);
  const [replayIndex, setReplayIndex] = useState(0);
  const replayIntervalRef = useRef<number | null>(null);
  // const[refresh, setRefresh] = useState(0)  
  const [, forceUpdate] = useState(0);
  
  const socketRef = useRef<Socket | null>(null)
  const { id } =useParams<{id: string}>();
  const [canvasName, setCanvasName] = useState("Untitled Canvas");
  const isDemo=new URLSearchParams(location.search).get("demo") === "true";
  useEffect(() => {
    
    socketRef.current = io("http://localhost:5000")
    

  // join canvas room
  if(!isDemo){
    socketRef.current.emit("joinCanvas", id);
  }

  // receive drawings from others
  socketRef.current.on("drawing", (data) => {
    if(!isDemo){
    setActions(prev=>[...prev,data.action])
    // drawFromOtherUser(action)
    }
  })

  // load existing drawings
  socketRef.current.on("loadDrawings", (drawings)=>{
    if(!isDemo) {
    setActions(drawings)
  }
  })

  // 🟢 receive online users count
  socketRef.current.on("onlineUsers", (count: number) => {
    setOnlineUsers(count)
  })
// socketRef.current.off("chatMessage")

socketRef.current.on("chatMessage",(msg)=>{
  setChatMessages(prev => [...prev,msg])
})
  if(isDemo){
    toast("Canvas Will Not Be Saved", { icon: "⚠️" });}
    return () => {
      socketRef.current?.disconnect();
      socketRef.current?.off("drawing")
      socketRef.current?.off("loadDrawings")
      socketRef.current?.off("onlineUsers")
      socketRef.current?.off("chatMessage")
    }
  }, [id,isDemo])


useEffect(() => {

  if (!canvasRef.current) return

  const ctx = canvasRef.current.getContext("2d")

  if (!ctx) return

  // clear canvas
  ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)

  // redraw all actions
  actions.forEach(action => {
    drawFromOtherUser(action)
  })

}, [actions])
const drawFromOtherUser = (action: DrawAction) => {
    const ctx = canvasRef.current?.getContext("2d")
  if (!ctx) return

  ctx.strokeStyle = action.color
  ctx.lineWidth = 2

  ctx.beginPath()
  if(!action.points) return

  action.points.forEach((point: { x: number; y: number }, index:number) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y)
    } else {
      ctx.lineTo(point.x, point.y)
    }
  })

  ctx.stroke()
}


  // Redraw canvas
  const redrawCanvas = useCallback((actionsToRender: DrawAction[]) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 1;
    const gridSize = 30;
    for (let x = 0; x <= canvas.width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Draw actions
    actionsToRender.forEach((action) => {
      ctx.strokeStyle = action.color;
      ctx.fillStyle = action.color;
      ctx.lineWidth = action.strokeWidth;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      if (action.type === "pen" && action.points) {
        ctx.beginPath();
        action.points.forEach((point, i) => {
          if (i === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
      } else if (action.type === "eraser" && action.points) {
        ctx.strokeStyle = "#f8fafc";
        ctx.lineWidth = action.strokeWidth * 3;
        ctx.beginPath();
        action.points.forEach((point, i) => {
          if (i === 0) ctx.moveTo(point.x, point.y);
          else ctx.lineTo(point.x, point.y);
        });
        ctx.stroke();
      } else if (action.type === "rectangle" && action.startX !== undefined) {
        const width = (action.endX || 0) - action.startX;
        const height = (action.endY || 0) - (action.startY || 0);
        ctx.strokeRect(action.startX, action.startY || 0, width, height);
      } else if (action.type === "circle" && action.startX !== undefined) {
        const radius = Math.sqrt(
          Math.pow((action.endX || 0) - action.startX, 2) +
            Math.pow((action.endY || 0) - (action.startY || 0), 2)
        );
        ctx.beginPath();
        ctx.arc(action.startX, action.startY || 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      } else if (action.type === "text" && action.text) {
        ctx.font = `${action.strokeWidth * 4}px "Space Grotesk", sans-serif`;
        ctx.fillText(action.text, action.startX || 0, action.startY || 0);
      }
    });
  }, []);

  useEffect(() => {

  const fetchCanvas = async () => {

    try {

      const response = await fetch(`http://localhost:5000/canvas/${id}`);

      const data = await response.json();
      const name = data?.name || data?.canvas?.name || data?.data?.name;

      if (name) {
        setCanvasName(name);
      }
        
      

    } catch {
      toast.error("Failed to load canvas name");
    }

  };
if(id){
  fetchCanvas();
}
}, [id]);
  // Resize canvas
  useEffect(() => {
    const resizeCanvas = () => {
      const canvas = canvasRef.current;
      const container = containerRef.current;
      if (!canvas || !container) return;

      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
      redrawCanvas(actions);
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    return () => window.removeEventListener("resize", resizeCanvas);
  }, [actions, redrawCanvas]);

  // Redraw on actions change
  useEffect(() => {
    if (!isReplaying) {
      redrawCanvas(actions);
    }
  }, [actions, isReplaying, redrawCanvas]);

  // Get mouse position relative to canvas
  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  // Drawing handlers
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isReplaying) return;
    const pos = getMousePos(e);
    setIsDrawing(true);
    setUndoneActions([]);

    if (tool === "text") {
      const text = prompt("Enter text:");
      if (text) {
        const newAction: DrawAction = {
          id: crypto.randomUUID(),
          type: "text",
          text,
          startX: pos.x,
          startY: pos.y,
          color,
          strokeWidth,
          timestamp: Date.now(),
          user: "You",
        };
        setActions((prev) => [...prev, newAction]);
      }
      setIsDrawing(false);
      return;
    }

    const newAction: DrawAction = {
      id: crypto.randomUUID(),
      type: tool,
      points: tool === "pen" || tool === "eraser" ? [pos] : undefined,
      startX: pos.x,
      startY: pos.y,
      color,
      strokeWidth,
      timestamp: Date.now(),
      user: "You",
    };
    setCurrentAction(newAction);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentAction || isReplaying) return;
    const pos = getMousePos(e);

    if (tool === "pen" || tool === "eraser") {
      setCurrentAction((prev) => {
        if (!prev) return prev;
        return { ...prev, points: [...(prev.points || []), pos] };
      });
    } else {
      setCurrentAction((prev) => {
        if (!prev) return prev;
        return { ...prev, endX: pos.x, endY: pos.y };
      });
    }

    // Live preview
    const canvas = canvasRef.current;
    if (!canvas) return;
    redrawCanvas(actions);
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.strokeStyle = tool === "eraser" ? "#f8fafc" : color;
    ctx.lineWidth = tool === "eraser" ? strokeWidth * 3 : strokeWidth;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (tool === "pen" || tool === "eraser") {
      const points = currentAction.points || [];
      ctx.beginPath();
      points.forEach((point, i) => {
        if (i === 0) ctx.moveTo(point.x, point.y);
        else ctx.lineTo(point.x, point.y);
      });
      ctx.lineTo(pos.x, pos.y);
      ctx.stroke();
    } else if (tool === "rectangle") {
      const width = pos.x - (currentAction.startX || 0);
      const height = pos.y - (currentAction.startY || 0);
      ctx.strokeRect(currentAction.startX || 0, currentAction.startY || 0, width, height);
    } else if (tool === "circle") {
      const radius = Math.sqrt(
        Math.pow(pos.x - (currentAction.startX || 0), 2) +
          Math.pow(pos.y - (currentAction.startY || 0), 2)
      );
      ctx.beginPath();
      ctx.arc(currentAction.startX || 0, currentAction.startY || 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const stopDrawing = () => {
    if (!isDrawing || !currentAction || isReplaying) return;
    setIsDrawing(false);
    setActions((prev)=>[...prev,currentAction])

socketRef.current?.emit("drawing",{
   canvasId:id,
   action:currentAction
})
//     if (socketRef.current) {
//   socketRef.current?.emit("drawing", currentAction)
// }
    setCurrentAction(null);
  };

  // Undo/Redo
  const undo = () => {
    if (actions.length === 0 || isReplaying) return;
    const lastAction = actions[actions.length - 1];
    setActions((prev) => prev.slice(0, -1));
    setUndoneActions((prev) => [...prev, lastAction]);
  };
const [replayTime, setReplayTime] = useState(0)
  const redo = () => {
    if (undoneActions.length === 0 || isReplaying) return;
    const lastUndone = undoneActions[undoneActions.length - 1];
    setUndoneActions((prev) => prev.slice(0, -1));
    setActions((prev) => [...prev, lastUndone]);
  };

  // Export
  const exportCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement("a");
    link.download = `${canvasName.replace(/\s+/g, "-")}-${id}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
  };

  // Time Replay
  const startReplay = () => {
    setReplayIndex(0)
    setReplayTime(prev => prev + 1)
    if (actions.length === 0) return;
    setIsReplaying(true);
    setReplayIndex(0);

    let index = 0;
    replayIntervalRef.current = window.setInterval(() => {
      if (index < actions.length) {
        setReplayIndex(index);
        redrawCanvas(actions.slice(0, index));
        index++;
      } else {
        stopReplay();
      }
    }, 200);
  };
  const formatTime = (seconds:number) => {

  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60

  return `${mins.toString().padStart(2,"0")}:${secs.toString().padStart(2,"0")}`

}

  const stopReplay = () => {
    setIsReplaying(false);
    if (replayIntervalRef.current) {
      clearInterval(replayIntervalRef.current);
      replayIntervalRef.current = null;
    }
    redrawCanvas(actions);
  };

  // Chat
const sendMessage = () => {

  if (!newMessage.trim()) return

  const name = localStorage.getItem("userName") || "Guest"

  socketRef.current?.emit("chatMessage", {
    canvasId: id,
    user: name,
    text: newMessage,
    time: new Date()
  })

  setNewMessage("")
}

  const tools = [
    { id: "pen", icon: Pencil, label: "Pen" },
    { id: "rectangle", icon: Square, label: "Rectangle" },
    { id: "circle", icon: Circle, label: "Circle" },
    { id: "text", icon: Type, label: "Text" },
    { id: "eraser", icon: Eraser, label: "Eraser" },
  ] as const;

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="h-14 border-b border-border flex items-center justify-between px-4 shrink-0">
        <div className="flex items-center gap-4">
          <Link to="/" className="p-2 hover:bg-muted rounded-lg transition-colors">
            <ChevronLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="font-display font-semibold">{canvasName}</h1>
            <p className="text-xs text-muted-foreground">Canvas ID: {id}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 px-3 py-1.5 bg-green-100 text-green-700 rounded-full text-sm">
            <Users className="w-4 h-4" />
            <span>{onlineUsers} online</span>
          </div>
          <Button variant="ghost" size="sm" onClick={() => setShowHistory(prev => !prev)}>
            <History className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setShowChat(prev => !prev)}>
            <MessageSquare className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="sm" onClick={exportCanvas}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Tools Sidebar */}
        <div className="w-16 border-r border-border flex flex-col items-center py-4 gap-2 shrink-0">
          {tools.map((t) => (
            <button
              key={t.id}
              onClick={() => setTool(t.id)}
              className={`p-3 rounded-xl transition-all ${
                tool === t.id
                  ? "bg-primary text-primary-foreground shadow-lg"
                  : "hover:bg-muted"
              }`}
              title={t.label}
            >
              <t.icon className="w-5 h-5" />
            </button>
          ))}

          <div className="h-px w-8 bg-border my-2" />

          {/* Stroke Width */}
          <div className="flex flex-col gap-1">
            {STROKE_WIDTHS.map((sw) => (
              <button
                key={sw}
                onClick={() => setStrokeWidth(sw)}
                className={`w-10 h-6 flex items-center justify-center rounded transition-all ${
                  strokeWidth === sw ? "bg-muted" : "hover:bg-muted/50"
                }`}
              >
                <Minus style={{ strokeWidth: sw }} className="text-foreground" />
              </button>
            ))}
          </div>

          <div className="h-px w-8 bg-border my-2" />

          {/* Colors */}
          <div className="flex flex-col gap-1">
            {COLORS.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`w-7 h-7 rounded-full border-2 transition-transform ${
                  color === c ? "scale-110 border-foreground" : "border-transparent hover:scale-105"
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>

          <div className="flex-1" />

          {/* Undo/Redo */}
          <button
            onClick={undo}
            disabled={actions.length === 0}
            className="p-3 rounded-xl hover:bg-muted disabled:opacity-30 transition-all"
          >
            <Undo className="w-5 h-5" />
          </button>
          <button
            onClick={redo}
            disabled={undoneActions.length === 0}
            className="p-3 rounded-xl hover:bg-muted disabled:opacity-30 transition-all"
          >
            <Redo className="w-5 h-5" />
          </button>
        </div>

        {/* Canvas */}
        <div ref={containerRef} className="flex-1 relative z-0">
          <canvas
            ref={canvasRef}
            onMouseDown={startDrawing}
            onMouseMove={draw}
            onMouseUp={stopDrawing}
            onMouseLeave={stopDrawing}
            className="absolute inset-0 cursor-crosshair z-0"
          />
        </div>

        {/* Time Replay Panel */}
        {showHistory && (
          <div className="w-72 border-l border-border flex flex-col shrink-0 z-10 bg-background">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-display font-semibold">Time Replay</h3>
              <Button 
              variant="ghost" size="sm" onClick={() =>{ setShowHistory(prev=>!prev);forceUpdate(n=>n+1);
              }} className="p-1 hover:bg-muted rounded">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="p-4 flex-1">
              <div className="flex justify-center mb-4">
                <Button
                  onClick={isReplaying ? stopReplay : startReplay}
                  disabled={actions.length === 0}
                  className="flex-1 gradient-primary text-white"
                >
                  {isReplaying ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                  {isReplaying ? "Playing..." : "Play Replay"}
                </Button>
              </div>
              
              {isReplaying && (

  <div className="mb-4">

    {/* timeline bar */}
    <div className="h-2 bg-muted rounded-full overflow-hidden">

      <div
        className="flex-1 gradient-primary "
        style={{ width: `${actions.length ? (replayIndex / actions.length) * 100 : 0}%` }}
      />

    </div>

    {/* time display */}
    <div className="flex justify-between text-xs text-muted-foreground mt-2">

      <span>{formatTime(replayTime)}</span>

      <span>{formatTime(actions.length)}</span>

    </div>

  </div>

)}
                  {/* <p className="text-xs text-muted-foreground mt-2 text-center">
                    Action {replayIndex} of {actions.length}
                  </p>
                </div>
              )} */}

              <div className="space-y-2 overflow-y-auto max-h-[400px]">
                <p className="text-sm text-muted-foreground mb-2">
                  {actions.length} actions recorded
                </p>
                {actions.slice(-10).reverse().map((action) => (
                  <div
                    key={action.id}
                    className="text-xs p-2 bg-muted rounded-lg flex items-center gap-2"
                  >
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: action.color }}
                    />
                    <span className="capitalize">{action.type}</span>
                    <span className="text-muted-foreground ml-auto">{action.user}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Chat Panel */}
        {showChat && (
          <div className="w-72 border-l border-border flex flex-col shrink-0 z-10 bg-background">
            <div className="p-4 border-b border-border flex items-center justify-between">
              <h3 className="font-display font-semibold">Chat</h3>
              <Button   variant="ghost" size="sm" onClick={() => {setShowChat(prev=>!prev);;forceUpdate(n=>n+1); 
                }} className="p-1 hover:bg-muted rounded">
                <X className="w-4 h-4" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {chatMessages.map((msg, i) => (
                <div key={i} className="text-sm">
                  <div className="flex items-baseline gap-2">
                    <span className="font-semibold text-primary">{msg.user}</span>
                    <span className="text-xs text-muted-foreground">
                      {new Date(msg.time).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                  <p className="text-foreground">{msg.text}</p>
                </div>
              ))}
            </div>
            <div className="p-4 border-t border-border">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button size="sm" onClick={sendMessage} className="gradient-primary text-white">
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
