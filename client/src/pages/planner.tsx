import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useEffect } from "react";
import { toast } from "@/hooks/use-toast";

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Planner() {
  
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("highlight") === "weekend") {
        toast({
            title: "Weekend Plan",
            description: "You have no posts scheduled for Sat/Sun. Let's create one!",
            duration: 5000,
        });
    }
  }, []);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-white">Planner</h2>
            <p className="text-muted-foreground mt-1">Schedule your content for the month.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 text-white"><ChevronLeft className="w-4 h-4" /></Button>
            <div className="font-medium px-4 text-white">October 2025</div>
            <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 text-white"><ChevronRight className="w-4 h-4" /></Button>
            <Button className="ml-2 bg-white text-black hover:bg-gray-200"><Plus className="w-4 h-4 mr-2"/> Schedule</Button>
          </div>
        </div>

        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-0">
            {/* Calendar Header */}
            <div className="grid grid-cols-7 border-b border-white/10 bg-black/40">
              {DAYS.map((day) => (
                <div key={day} className="p-4 text-center text-sm font-medium text-gray-400 border-r border-white/10 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid (Mock 1 Week) */}
            <div className="grid grid-cols-7 h-[600px] bg-black/20">
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 2; // Offset to start mid-week for demo
                const isToday = day === 14; // Mock Today
                
                return (
                  <div key={i} className={`border-b border-r border-white/10 last:border-r-0 p-2 min-h-[100px] relative hover:bg-white/5 transition-colors ${day < 1 || day > 31 ? 'bg-white/5' : ''}`}>
                    <div className={`text-sm mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-purple-600 text-white font-bold' : 'text-gray-400'}`}>
                      {day > 0 && day <= 31 ? day : ''}
                    </div>

                    {day === 12 && (
                       <div className="bg-blue-900/40 text-blue-300 border border-blue-500/20 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:bg-blue-900/60 transition-colors">
                         <span className="font-bold mr-1">LI:</span> 5 Tips for SaaS
                       </div>
                    )}
                    
                    {day === 15 && (
                       <div className="bg-sky-900/40 text-sky-300 border border-sky-500/20 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:bg-sky-900/60 transition-colors">
                         <span className="font-bold mr-1">TW:</span> Startup Myths
                       </div>
                    )}

                    {day === 16 && (
                       <div className="bg-pink-900/40 text-pink-300 border border-pink-500/20 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:bg-pink-900/60 transition-colors">
                         <span className="font-bold mr-1">IG:</span> Diwali Offer
                       </div>
                    )}

                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
