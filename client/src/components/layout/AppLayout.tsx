import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  PenTool, 
  Calendar, 
  MessageSquare, 
  BarChart2, 
  Settings, 
  Zap,
  Menu,
  X,
  LogOut,
  Lightbulb
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type { BrandProfile } from "@shared/schema";

const NAVIGATION = [
  { name: "Dashboard", href: "/app/dashboard", icon: LayoutDashboard },
  { name: "Brand & Tone", href: "/app/brand-tone", icon: Zap },
  { name: "Ideas", href: "/app/ideas", icon: Lightbulb },
  { name: "Content Studio", href: "/app/content-studio", icon: PenTool },
  { name: "Planner", href: "/app/planner", icon: Calendar },
  { name: "Lead Inbox", href: "/app/lead-inbox", icon: MessageSquare },
  { name: "Insights", href: "/app/insights", icon: BarChart2 },
  { name: "Settings", href: "/app/settings", icon: Settings },
];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const queryClient = useQueryClient();

  const { data: brandProfile } = useQuery<BrandProfile>({
    queryKey: ["/api/brand-profile"],
  });

  const { data: credits } = useQuery<{ plan: string }>({
    queryKey: ["/api/credits"],
  });

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST", credentials: "include" });
      queryClient.clear();
      setLocation("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const brandName = brandProfile?.name || "My Brand";
  const brandInitials = brandName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();
  const planLabel = credits?.plan === "pro" ? "Pro Plan" : "Free Plan";

  const NavContent = () => (
    <div className="flex flex-col h-full bg-black/95 text-white border-r border-white/10">
      <div className="h-16 flex items-center px-6 border-b border-white/10">
        <Link href="/">
          <div className="flex items-center gap-2 font-display font-bold text-xl tracking-tight cursor-pointer">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white shadow-[0_0_10px_rgba(168,85,247,0.4)]">
              L
            </div>
            LaunchPadia
          </div>
        </Link>
      </div>

      <div className="flex-1 py-6 px-3 space-y-1">
        {NAVIGATION.map((item) => {
          const isActive = location === item.href;
          return (
            <Link key={item.name} href={item.href}>
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all cursor-pointer group",
                  isActive
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/20 shadow-[0_0_10px_rgba(168,85,247,0.1)]"
                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                )}
              >
                <item.icon className={cn("w-5 h-5 transition-colors", isActive ? "text-purple-400" : "text-muted-foreground group-hover:text-white")} />
                {item.name}
              </div>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 border border-white/10 flex items-center justify-center text-white font-medium">
            {brandInitials}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate text-white">{brandName}</p>
            <p className="text-xs text-muted-foreground truncate">{planLabel}</p>
          </div>
          <Button 
            variant="ghost" 
            size="icon" 
            className="text-muted-foreground hover:text-white"
            onClick={handleLogout}
            data-testid="button-logout"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex text-foreground">
      {/* Desktop Sidebar */}
      <div className="hidden md:block w-64 flex-shrink-0">
        <NavContent />
      </div>

      {/* Mobile Sidebar */}
      <div className="md:hidden">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetContent side="left" className="p-0 w-64 border-r-0 bg-black">
            <NavContent />
          </SheetContent>
        </Sheet>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 bg-background">
        <header className="h-16 border-b border-white/10 bg-background/50 backdrop-blur-sm flex items-center justify-between px-4 md:px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
             <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
            </Sheet>
            <h1 className="text-lg font-semibold font-display text-white">
              {NAVIGATION.find((n) => n.href === location)?.name || "LaunchPadia"}
            </h1>
          </div>
          <div className="flex items-center gap-2">
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
