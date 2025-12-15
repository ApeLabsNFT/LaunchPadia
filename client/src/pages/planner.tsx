import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Plus, Clock, MessageSquare, Trash2, Edit } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState } from "react";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Planner() {
  const queryClient = useQueryClient();
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isItemDrawerOpen, setIsItemDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContentId, setSelectedContentId] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");

  const { data: scheduledContent = [] } = useQuery({
    queryKey: ['scheduled-content'],
    queryFn: async () => {
      const res = await fetch('/api/scheduled-content');
      if (!res.ok) throw new Error('Failed to fetch scheduled content');
      return res.json();
    }
  });

  const { data: library = [] } = useQuery({
    queryKey: ['content-library'],
    queryFn: async () => {
      const res = await fetch('/api/content-library');
      if (!res.ok) throw new Error('Failed to fetch library');
      return res.json();
    }
  });

  const createScheduleMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/scheduled-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to schedule content');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduled-content'] });
      setIsScheduleModalOpen(false);
      toast({ title: "Scheduled!", description: "Your content is live on the calendar." });
    }
  });

  const deleteScheduleMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/scheduled-content/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to unschedule content');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduled-content'] });
      setIsItemDrawerOpen(false);
      toast({ title: "Unscheduling...", description: "Post removed from planner." });
    }
  });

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

  const handleItemClick = (e: React.MouseEvent, item: any) => {
      e.stopPropagation();
      setSelectedItem(item);
      setIsItemDrawerOpen(true);
  };

  const handleUnschedule = () => {
      if (selectedItem?.id) {
        deleteScheduleMutation.mutate(selectedItem.id);
      }
  };

  const handleReschedule = () => {
      setIsItemDrawerOpen(false);
      setIsScheduleModalOpen(true);
  };

  const handleScheduleSubmit = () => {
      if (!selectedContentId || !scheduleDate || !scheduleTime) {
        toast({ title: "Missing fields", description: "Please select content, date and time.", variant: "destructive" });
        return;
      }

      createScheduleMutation.mutate({
        contentId: selectedContentId,
        scheduledFor: `${scheduleDate}T${scheduleTime}:00`
      });
  };

  // Mock Calendar Logic
  const renderCalendarCell = (dayIndex: number) => {
    const day = dayIndex - 2; 
    const isToday = day === 14; 
    
    // Mock Data Items
    let item = null;
    if (day === 12) item = { id: '1', title: '5 Tips for SaaS', channel: 'linkedin', time: '10:00 AM' };
    if (day === 15) item = { id: '2', title: 'Startup Myths', channel: 'twitter', time: '2:00 PM' };
    if (day === 16) item = { id: '3', title: 'Diwali Offer', channel: 'instagram', time: '6:00 PM' };

    return (
        <div 
            key={dayIndex} 
            className={`border-b border-r border-white/10 last:border-r-0 p-2 min-h-[100px] relative hover:bg-white/5 transition-colors cursor-pointer group ${day < 1 || day > 31 ? 'bg-white/5' : ''}`}
            onClick={() => { if(day > 0 && day <= 31) setIsScheduleModalOpen(true); }}
        >
            <div className={`text-sm mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-purple-600 text-white font-bold' : 'text-gray-400'}`}>
                {day > 0 && day <= 31 ? day : ''}
            </div>

            {item && (
                <div 
                    onClick={(e) => handleItemClick(e, item)}
                    className={`
                        text-xs p-1.5 rounded mb-1 truncate cursor-pointer transition-all hover:scale-[1.02] shadow-sm
                        ${item.channel === 'linkedin' ? 'bg-blue-900/40 text-blue-300 border border-blue-500/20 hover:bg-blue-900/60' : ''}
                        ${item.channel === 'twitter' ? 'bg-sky-900/40 text-sky-300 border border-sky-500/20 hover:bg-sky-900/60' : ''}
                        ${item.channel === 'instagram' ? 'bg-pink-900/40 text-pink-300 border border-pink-500/20 hover:bg-pink-900/60' : ''}
                    `}
                >
                    <span className="font-bold mr-1 uppercase">{item.channel.substring(0, 2)}:</span> {item.title}
                </div>
            )}
            
            {/* Add Button on Hover (Desktop) */}
            {day > 0 && day <= 31 && !item && (
                 <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 pointer-events-none">
                    <Plus className="w-5 h-5 text-gray-500" />
                 </div>
            )}
        </div>
    );
  };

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
            <Button className="ml-2 bg-white text-black hover:bg-gray-200" onClick={() => setIsScheduleModalOpen(true)}><Plus className="w-4 h-4 mr-2"/> Schedule</Button>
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
              {Array.from({ length: 35 }).map((_, i) => renderCalendarCell(i))}
            </div>
          </CardContent>
        </Card>
        
        {/* Schedule Modal */}
        <Dialog open={isScheduleModalOpen} onOpenChange={setIsScheduleModalOpen}>
            <DialogContent className="bg-black border border-white/10 text-white sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle>Schedule Content</DialogTitle>
                    <DialogDescription>Select content from your library to schedule.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                     <div className="space-y-2">
                         <Label>Search Library</Label>
                         <Input 
                            placeholder="Type to search..." 
                            className="bg-white/5 border-white/10" 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                     </div>
                     
                     <div className="h-[200px] overflow-y-auto border border-white/10 rounded-md bg-white/5 p-2 space-y-2">
                        {library.filter((c: any) => c.title.toLowerCase().includes(searchQuery.toLowerCase())).map((item: any) => (
                            <div 
                                key={item.id} 
                                className={`p-2 hover:bg-white/10 rounded cursor-pointer flex justify-between items-center group ${selectedContentId === item.id ? 'bg-purple-500/20 border border-purple-500/50' : ''}`}
                                onClick={() => setSelectedContentId(item.id)}
                            >
                                <span className="text-sm truncate max-w-[250px]">{item.title}</span>
                                <Badge variant="secondary" className="text-[10px] bg-black/50 text-gray-400">{item.channel}</Badge>
                            </div>
                        ))}
                     </div>

                     <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Date</Label>
                            <Input 
                                type="date" 
                                className="bg-white/5 border-white/10" 
                                value={scheduleDate}
                                onChange={(e) => setScheduleDate(e.target.value)}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Time</Label>
                            <Input 
                                type="time" 
                                className="bg-white/5 border-white/10" 
                                value={scheduleTime}
                                onChange={(e) => setScheduleTime(e.target.value)}
                            />
                        </div>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setIsScheduleModalOpen(false)} className="hover:bg-white/10">Cancel</Button>
                    <Button onClick={handleScheduleSubmit} className="bg-purple-600 hover:bg-purple-700 text-white">Schedule Post</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Item Details Drawer */}
        <Sheet open={isItemDrawerOpen} onOpenChange={setIsItemDrawerOpen}>
            <SheetContent className="bg-black border-l border-white/10 text-white">
                <SheetHeader>
                    <SheetTitle>Scheduled Post</SheetTitle>
                    <SheetDescription>Manage this scheduled item.</SheetDescription>
                </SheetHeader>
                {selectedItem && (
                    <div className="space-y-6 py-6">
                        <div className="space-y-4">
                            <div className="p-4 bg-white/5 border border-white/10 rounded-lg">
                                <div className="flex items-center gap-2 mb-2">
                                    <Badge variant="outline" className="capitalize border-white/20 text-gray-300">{selectedItem.channel}</Badge>
                                    <span className="text-xs text-muted-foreground flex items-center"><Clock className="w-3 h-3 mr-1"/> {selectedItem.time}</span>
                                </div>
                                <h3 className="font-semibold text-lg">{selectedItem.title}</h3>
                                <p className="text-sm text-gray-400 mt-2">This is a preview of the content scheduled for this slot.</p>
                            </div>
                        </div>
                        
                        <div className="flex flex-col gap-3">
                            <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5" onClick={handleReschedule}>
                                <Edit className="w-4 h-4 mr-2"/> Reschedule / Edit
                            </Button>
                            <Button variant="destructive" className="w-full justify-start" onClick={handleUnschedule}>
                                <Trash2 className="w-4 h-4 mr-2"/> Unschedule
                            </Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>
      </div>
    </AppLayout>
  );
}
