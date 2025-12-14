import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Planner() {
  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight">Planner</h2>
            <p className="text-muted-foreground mt-1">Schedule your content for the month.</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon"><ChevronLeft className="w-4 h-4" /></Button>
            <div className="font-medium px-2">October 2025</div>
            <Button variant="outline" size="icon"><ChevronRight className="w-4 h-4" /></Button>
            <Button className="ml-2"><Plus className="w-4 h-4 mr-2"/> Schedule</Button>
          </div>
        </div>

        <Card>
          <CardContent className="p-0">
            {/* Calendar Header */}
            <div className="grid grid-cols-7 border-b">
              {DAYS.map((day) => (
                <div key={day} className="p-4 text-center text-sm font-medium text-muted-foreground border-r last:border-r-0">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar Grid (Mock 1 Week) */}
            <div className="grid grid-cols-7 h-[600px]">
              {Array.from({ length: 35 }).map((_, i) => {
                const day = i - 2; // Offset to start mid-week for demo
                const isToday = day === 14; // Mock Today
                
                return (
                  <div key={i} className={`border-b border-r last:border-r-0 p-2 min-h-[100px] relative hover:bg-muted/10 transition-colors ${day < 1 || day > 31 ? 'bg-muted/20' : ''}`}>
                    <div className={`text-sm mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-primary text-primary-foreground font-bold' : 'text-muted-foreground'}`}>
                      {day > 0 && day <= 31 ? day : ''}
                    </div>

                    {day === 12 && (
                       <div className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:opacity-80">
                         <span className="font-bold mr-1">LI:</span> 5 Tips for SaaS
                       </div>
                    )}
                    
                    {day === 15 && (
                       <div className="bg-sky-100 text-sky-700 dark:bg-sky-900/30 dark:text-sky-300 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:opacity-80">
                         <span className="font-bold mr-1">TW:</span> Startup Myths
                       </div>
                    )}

                    {day === 16 && (
                       <div className="bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-300 text-xs p-1.5 rounded mb-1 truncate cursor-pointer hover:opacity-80">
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
