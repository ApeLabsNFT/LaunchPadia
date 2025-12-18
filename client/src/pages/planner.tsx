import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Plus, Clock, Trash2, Edit, CalendarDays } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useEffect, useState, useMemo } from "react";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from "@/components/ui/sheet";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

interface ScheduledItem {
  id: string;
  contentId: string;
  scheduledAt: string;
  channel: string;
  title?: string;
  content?: string;
}

interface LibraryItem {
  id: string;
  title: string;
  content: string;
  channel: string;
}

export default function Planner() {
  const queryClient = useQueryClient();
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [isItemDrawerOpen, setIsItemDrawerOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState<ScheduledItem | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedContentId, setSelectedContentId] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");
  const [editingScheduleId, setEditingScheduleId] = useState<string | null>(null);
  
  const now = new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());

  const { data: scheduledContent = [] } = useQuery<ScheduledItem[]>({
    queryKey: ['scheduled-content'],
    queryFn: async () => {
      const res = await fetch('/api/scheduled-content');
      if (!res.ok) throw new Error('Failed to fetch scheduled content');
      return res.json();
    }
  });

  const { data: library = [] } = useQuery<LibraryItem[]>({
    queryKey: ['content-library'],
    queryFn: async () => {
      const res = await fetch('/api/content-library');
      if (!res.ok) throw new Error('Failed to fetch library');
      return res.json();
    }
  });

  const contentMap = useMemo(() => {
    const map = new Map<string, LibraryItem>();
    library.forEach((item) => map.set(item.id, item));
    return map;
  }, [library]);

  const scheduledByDate = useMemo(() => {
    const map = new Map<string, ScheduledItem[]>();
    scheduledContent.forEach((item) => {
      const date = new Date(item.scheduledAt);
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(item);
    });
    return map;
  }, [scheduledContent]);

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
      queryClient.invalidateQueries({ queryKey: ['user-progress'] });
      resetModal();
      toast({ title: "Scheduled!", description: "Your content is live on the calendar." });
    }
  });

  const updateScheduleMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const res = await fetch(`/api/scheduled-content/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update schedule');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['scheduled-content'] });
      resetModal();
      toast({ title: "Updated!", description: "Schedule has been updated." });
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
      setSelectedItem(null);
      toast({ title: "Removed", description: "Post removed from planner." });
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

  const resetModal = () => {
    setIsScheduleModalOpen(false);
    setSelectedContentId("");
    setScheduleDate("");
    setScheduleTime("");
    setEditingScheduleId(null);
    setSearchQuery("");
  };

  const handleItemClick = (e: React.MouseEvent, item: ScheduledItem) => {
    e.stopPropagation();
    const libraryItem = contentMap.get(item.contentId);
    setSelectedItem({
      ...item,
      title: libraryItem?.title || 'Untitled',
      content: libraryItem?.content || ''
    });
    setIsItemDrawerOpen(true);
  };

  const handleUnschedule = () => {
    if (selectedItem?.id) {
      deleteScheduleMutation.mutate(selectedItem.id);
    }
  };

  const handleReschedule = () => {
    if (selectedItem) {
      const date = new Date(selectedItem.scheduledAt);
      setEditingScheduleId(selectedItem.id);
      setSelectedContentId(selectedItem.contentId);
      setScheduleDate(date.toISOString().split('T')[0]);
      setScheduleTime(date.toTimeString().slice(0, 5));
      setIsItemDrawerOpen(false);
      setIsScheduleModalOpen(true);
    }
  };

  const handleScheduleSubmit = () => {
    if (!selectedContentId || !scheduleDate || !scheduleTime) {
      toast({ title: "Missing fields", description: "Please select content, date and time.", variant: "destructive" });
      return;
    }

    const libraryItem = contentMap.get(selectedContentId);
    const channel = libraryItem?.channel || 'general';

    if (editingScheduleId) {
      updateScheduleMutation.mutate({
        id: editingScheduleId,
        data: {
          contentId: selectedContentId,
          scheduledAt: `${scheduleDate}T${scheduleTime}:00`,
          channel
        }
      });
    } else {
      createScheduleMutation.mutate({
        contentId: selectedContentId,
        scheduledAt: `${scheduleDate}T${scheduleTime}:00`,
        channel
      });
    }
  };

  const handleOpenScheduleModal = (day?: number) => {
    resetModal();
    if (day) {
      const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      setScheduleDate(dateStr);
      setScheduleTime("10:00");
    }
    setIsScheduleModalOpen(true);
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const getCalendarDays = () => {
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    let startDayOfWeek = firstDay.getDay();
    startDayOfWeek = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
    
    const days: (number | null)[] = [];
    for (let i = 0; i < startDayOfWeek; i++) {
      days.push(null);
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
    }
    while (days.length < 35) {
      days.push(null);
    }
    return days;
  };

  const calendarDays = getCalendarDays();

  const getChannelStyles = (channel: string) => {
    const ch = channel.toLowerCase();
    if (ch.includes('linkedin')) return 'bg-blue-900/40 text-blue-300 border border-blue-500/20 hover:bg-blue-900/60';
    if (ch.includes('twitter') || ch.includes('x')) return 'bg-sky-900/40 text-sky-300 border border-sky-500/20 hover:bg-sky-900/60';
    if (ch.includes('instagram')) return 'bg-pink-900/40 text-pink-300 border border-pink-500/20 hover:bg-pink-900/60';
    if (ch.includes('facebook')) return 'bg-indigo-900/40 text-indigo-300 border border-indigo-500/20 hover:bg-indigo-900/60';
    if (ch.includes('whatsapp')) return 'bg-green-900/40 text-green-300 border border-green-500/20 hover:bg-green-900/60';
    return 'bg-purple-900/40 text-purple-300 border border-purple-500/20 hover:bg-purple-900/60';
  };

  const formatTime = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
  };

  const renderCalendarCell = (day: number | null, index: number) => {
    const today = new Date();
    const isToday = day !== null && 
      today.getDate() === day && 
      today.getMonth() === currentMonth && 
      today.getFullYear() === currentYear;

    const dateKey = day ? `${currentYear}-${currentMonth}-${day}` : null;
    const items = dateKey ? scheduledByDate.get(dateKey) || [] : [];

    return (
      <div 
        key={index} 
        className={`border-b border-r border-white/10 last:border-r-0 p-2 min-h-[100px] relative hover:bg-white/5 transition-colors cursor-pointer group ${day === null ? 'bg-white/5' : ''}`}
        onClick={() => day && handleOpenScheduleModal(day)}
        data-testid={`calendar-cell-${day || 'empty'}`}
      >
        <div className={`text-sm mb-2 w-7 h-7 flex items-center justify-center rounded-full ${isToday ? 'bg-purple-600 text-white font-bold' : 'text-gray-400'}`}>
          {day || ''}
        </div>

        {items.slice(0, 2).map((item) => {
          const libraryItem = contentMap.get(item.contentId);
          const title = libraryItem?.title || 'Untitled';
          return (
            <div 
              key={item.id}
              onClick={(e) => handleItemClick(e, item)}
              className={`text-xs p-1.5 rounded mb-1 truncate cursor-pointer transition-all hover:scale-[1.02] shadow-sm ${getChannelStyles(item.channel)}`}
              data-testid={`scheduled-item-${item.id}`}
            >
              <span className="font-bold mr-1 uppercase">{item.channel.substring(0, 2)}:</span> {title}
            </div>
          );
        })}

        {items.length > 2 && (
          <div className="text-xs text-gray-500 mt-1">+{items.length - 2} more</div>
        )}
        
        {day !== null && items.length === 0 && (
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
            <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 text-white" onClick={handlePrevMonth} data-testid="button-prev-month">
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <div className="font-medium px-4 text-white min-w-[150px] text-center" data-testid="text-current-month">
              {MONTHS[currentMonth]} {currentYear}
            </div>
            <Button variant="outline" size="icon" className="border-white/10 hover:bg-white/5 text-white" onClick={handleNextMonth} data-testid="button-next-month">
              <ChevronRight className="w-4 h-4" />
            </Button>
            <Button className="ml-2 bg-white text-black hover:bg-gray-200" onClick={() => handleOpenScheduleModal()} data-testid="button-schedule-new">
              <Plus className="w-4 h-4 mr-2"/> Schedule
            </Button>
          </div>
        </div>

        {scheduledContent.length === 0 && (
          <div className="flex items-center gap-3 p-4 rounded-lg bg-purple-900/20 border border-purple-500/30">
            <CalendarDays className="w-5 h-5 text-purple-400" />
            <div className="text-sm text-purple-300">
              No content scheduled yet. Save content to your library first, then schedule it here.
            </div>
          </div>
        )}

        <Card className="bg-white/5 border-white/10">
          <CardContent className="p-0">
            <div className="grid grid-cols-7 border-b border-white/10 bg-black/40">
              {DAYS.map((day) => (
                <div key={day} className="p-4 text-center text-sm font-medium text-gray-400 border-r border-white/10 last:border-r-0">
                  {day}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-7 min-h-[600px] bg-black/20">
              {calendarDays.map((day, index) => renderCalendarCell(day, index))}
            </div>
          </CardContent>
        </Card>
        
        <Dialog open={isScheduleModalOpen} onOpenChange={(open) => { if (!open) resetModal(); else setIsScheduleModalOpen(true); }}>
          <DialogContent className="bg-black border border-white/10 text-white sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>{editingScheduleId ? 'Edit Schedule' : 'Schedule Content'}</DialogTitle>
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
                  data-testid="input-search-library"
                />
              </div>
              
              <div className="h-[200px] overflow-y-auto border border-white/10 rounded-md bg-white/5 p-2 space-y-2">
                {library.length === 0 ? (
                  <div className="text-sm text-gray-500 text-center py-8">
                    No content in library. Generate and save content first.
                  </div>
                ) : (
                  library.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase())).map((item) => (
                    <div 
                      key={item.id} 
                      className={`p-2 hover:bg-white/10 rounded cursor-pointer flex justify-between items-center group ${selectedContentId === item.id ? 'bg-purple-500/20 border border-purple-500/50' : ''}`}
                      onClick={() => setSelectedContentId(item.id)}
                      data-testid={`library-item-${item.id}`}
                    >
                      <span className="text-sm truncate max-w-[250px]">{item.title}</span>
                      <Badge variant="secondary" className="text-[10px] bg-black/50 text-gray-400">{item.channel}</Badge>
                    </div>
                  ))
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Date</Label>
                  <Input 
                    type="date" 
                    className="bg-white/5 border-white/10" 
                    value={scheduleDate}
                    onChange={(e) => setScheduleDate(e.target.value)}
                    data-testid="input-schedule-date"
                  />
                </div>
                <div className="space-y-2">
                  <Label>Time</Label>
                  <Input 
                    type="time" 
                    className="bg-white/5 border-white/10" 
                    value={scheduleTime}
                    onChange={(e) => setScheduleTime(e.target.value)}
                    data-testid="input-schedule-time"
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={resetModal} className="hover:bg-white/10">Cancel</Button>
              <Button onClick={handleScheduleSubmit} className="bg-purple-600 hover:bg-purple-700 text-white" data-testid="button-submit-schedule">
                {editingScheduleId ? 'Update Schedule' : 'Schedule Post'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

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
                      <span className="text-xs text-muted-foreground flex items-center">
                        <Clock className="w-3 h-3 mr-1"/> {formatTime(selectedItem.scheduledAt)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-lg">{selectedItem.title}</h3>
                    {selectedItem.content && (
                      <p className="text-sm text-gray-400 mt-2 line-clamp-4">{selectedItem.content}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col gap-3">
                  <Button variant="outline" className="w-full justify-start border-white/10 hover:bg-white/5" onClick={handleReschedule} data-testid="button-reschedule">
                    <Edit className="w-4 h-4 mr-2"/> Reschedule / Edit
                  </Button>
                  <Button variant="destructive" className="w-full justify-start" onClick={handleUnschedule} data-testid="button-unschedule">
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
