import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardHeader, CardTitle, CardFooter, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Filter, MoreHorizontal, Plus, Sparkles, Copy, CalendarPlus, Trash2, Edit, Save, Loader2, RefreshCw, Check } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { UpgradeModal } from "@/components/upgrade-modal";

export default function ContentStudio() {
  const queryClient = useQueryClient();
  const [isIdeaDrawerOpen, setIsIdeaDrawerOpen] = useState(false);
  const [isUpgradeModalOpen, setIsUpgradeModalOpen] = useState(false);
  const [newIdea, setNewIdea] = useState({ title: "", description: "", channel: "instagram", language: "English", offerTag: "General" });

  const { data: ideas = [] } = useQuery({
    queryKey: ['content-ideas'],
    queryFn: async () => {
      const res = await fetch('/api/content-ideas');
      if (!res.ok) throw new Error('Failed to fetch ideas');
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
  
  // Generation State
  const [activeTab, setActiveTab] = useState("ideas");
  const [genType, setGenType] = useState("Product Post");
  const [genChannel, setGenChannel] = useState("instagram");
  const [genInstruction, setGenInstruction] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedResults, setGeneratedResults] = useState<any[]>([]);
  
  // Scheduling State
  const [isScheduleDialogOpen, setIsScheduleDialogOpen] = useState(false);
  const [scheduleData, setScheduleData] = useState({ date: "", time: "", contentId: "" });

  // Library Edit State
  const [editingContent, setEditingContent] = useState<any>(null);
  const [isEditDrawerOpen, setIsEditDrawerOpen] = useState(false);

  // Handle URL params for presets
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    const type = params.get("type");
    const channel = params.get("channel");
    const instruction = params.get("instruction");

    if (tab) setActiveTab(tab);
    if (type) setGenType(type);
    if (channel) setGenChannel(channel);
    if (instruction) setGenInstruction(instruction);
  }, []);

  const addIdeaMutation = useMutation({
    mutationFn: async (ideaData: any) => {
      const res = await fetch('/api/content-ideas', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(ideaData)
      });
      if (!res.ok) throw new Error('Failed to add idea');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-ideas'] });
      setIsIdeaDrawerOpen(false);
      toast({ title: "Idea Added", description: "New content idea saved successfully." });
    }
  });

  const deleteIdeaMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/content-ideas/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete idea');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-ideas'] });
      toast({ title: "Idea Deleted", description: "Idea removed from your list." });
    }
  });

  const handleAddIdea = () => {
    addIdeaMutation.mutate({
      title: newIdea.title,
      description: newIdea.description,
      channel: [newIdea.channel],
      language: newIdea.language,
      tags: ["new"],
      offerTag: newIdea.offerTag
    });
  };

  const handleDeleteIdea = (id: string) => {
    deleteIdeaMutation.mutate(id);
  };

  const generateMutation = useMutation({
    mutationFn: async (params: any) => {
      const res = await fetch('/api/generate-content', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(params)
      });
      if (!res.ok) {
        const error = await res.json();
        if (res.status === 402 || error.error === 'credits_exhausted') {
          throw new Error('credits_exhausted');
        }
        throw new Error(error.error || 'Failed to generate content');
      }
      return res.json();
    },
    onSuccess: (data) => {
      setIsGenerating(false);
      setGeneratedResults([{
        id: Math.random().toString(),
        title: `Generated ${genType}`,
        content: data.content,
        description: `Optimized for ${data.platform || genChannel} • ${data.language || 'Hinglish'}`,
        saved: false
      }]);
      toast({ title: "Content Generated", description: "AI has created your content." });
    },
    onError: (error: Error) => {
      setIsGenerating(false);
      if (error.message === 'credits_exhausted') {
        setIsUpgradeModalOpen(true);
      } else {
        toast({ 
          title: "Generation Failed", 
          description: error.message,
          variant: "destructive"
        });
      }
    }
  });

  const handleGenerate = () => {
    if (!genInstruction.trim()) {
      toast({ 
        title: "Missing Input", 
        description: "Please enter a topic or instruction for the content.",
        variant: "destructive"
      });
      return;
    }
    setIsGenerating(true);
    setGeneratedResults([]);
    
    generateMutation.mutate({
      contentType: genType.toLowerCase().replace(/ /g, '_'),
      platform: genChannel,
      topic: genInstruction,
      language: "Hinglish"
    });
  };

  const saveToLibraryMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/content-library', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to save to library');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-library'] });
      toast({ title: "Saved to Library", description: "Content saved as draft." });
    }
  });

  const handleSaveToLibrary = (resultId: string, content: string) => {
    setGeneratedResults(prev => prev.map(r => r.id === resultId ? { ...r, saved: true } : r));

    saveToLibraryMutation.mutate({
      title: "Generated Content",
      content: content,
      channel: genChannel,
      status: "draft",
      language: "Hinglish",
      type: genType
    });
  };

  const handleOpenSchedule = (contentId: string) => {
      setScheduleData({ ...scheduleData, contentId });
      setIsScheduleDialogOpen(true);
  };

  const handleConfirmSchedule = () => {
      setIsScheduleDialogOpen(false);
      toast({ title: "Scheduled!", description: "Content added to your planner." });
      // Optionally redirect to planner here
  };

  const handleOpenEdit = (content: any) => {
      setEditingContent(content);
      setIsEditDrawerOpen(true);
  };

  const updateLibraryMutation = useMutation({
    mutationFn: async ({ id, data }: any) => {
      const res = await fetch(`/api/content-library/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update content');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-library'] });
      setIsEditDrawerOpen(false);
      toast({ title: "Changes Saved", description: "Content updated successfully." });
    }
  });

  const deleteLibraryMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/content-library/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete content');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['content-library'] });
      setIsEditDrawerOpen(false);
      toast({ title: "Deleted", description: "Content removed from library." });
    }
  });

  const handleSaveEdit = () => {
      updateLibraryMutation.mutate({
        id: editingContent.id,
        data: {
          title: editingContent.title,
          content: editingContent.content,
          status: editingContent.status
        }
      });
  };

  const handleDeleteContent = (id: string) => {
      deleteLibraryMutation.mutate(id);
  };

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-white">Content Studio</h2>
            <p className="text-muted-foreground mt-1">Manage your ideas, generation, and library.</p>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 max-w-[400px] bg-white/5">
            <TabsTrigger value="ideas" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Ideas</TabsTrigger>
            <TabsTrigger value="generate" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Generate</TabsTrigger>
            <TabsTrigger value="library" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Library</TabsTrigger>
          </TabsList>

          {/* IDEAS TAB */}
          <TabsContent value="ideas" className="mt-6 space-y-6">
             <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-white">Content Ideas</h3>
                <Button size="sm" onClick={() => setIsIdeaDrawerOpen(true)} className="bg-white text-black hover:bg-gray-200"><Plus className="w-4 h-4 mr-2"/> Add Idea</Button>
             </div>
             
             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {ideas.map(idea => (
                    <Card key={idea.id} className="cursor-pointer bg-white/5 border-white/10 hover:border-purple-500/50 transition-colors group">
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <Badge variant="outline" className="mb-2 bg-yellow-500/10 text-yellow-500 border-yellow-500/20">{idea.offerTag || "General"}</Badge>
                                <Button variant="ghost" size="icon" className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-white" onClick={(e) => { e.stopPropagation(); handleDeleteIdea(idea.id); }}>
                                    <Trash2 className="w-4 h-4"/>
                                </Button>
                            </div>
                            <CardTitle className="text-base text-white">{idea.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">{idea.description}</p>
                            <div className="flex flex-wrap gap-2">
                                {idea.tags.map(tag => <Badge key={tag} variant="secondary" className="text-[10px] bg-white/10 text-gray-300 hover:bg-white/20">{tag}</Badge>)}
                            </div>
                        </CardContent>
                        <CardFooter className="pt-0 text-xs text-muted-foreground flex justify-between items-center">
                            <div className="flex gap-2">
                                {idea.channel.map(c => <span key={c} className="capitalize">{c}</span>)}
                            </div>
                            <Button variant="ghost" size="sm" className="h-6 text-xs text-purple-400 hover:text-purple-300 hover:bg-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => { setActiveTab("generate"); setGenInstruction(idea.description); }}>
                                Generate <Sparkles className="w-3 h-3 ml-1"/>
                            </Button>
                        </CardFooter>
                    </Card>
                ))}
             </div>

             {/* Add Idea Drawer */}
             <Sheet open={isIdeaDrawerOpen} onOpenChange={setIsIdeaDrawerOpen}>
                <SheetContent className="bg-black border-l border-white/10 text-white">
                    <SheetHeader>
                        <SheetTitle className="text-white">Add New Idea</SheetTitle>
                        <SheetDescription>Capture a thought for your next post.</SheetDescription>
                    </SheetHeader>
                    <div className="space-y-4 py-6">
                        <div className="space-y-2">
                            <Label>Title</Label>
                            <Input 
                                className="bg-white/5 border-white/10" 
                                placeholder="e.g. Diwali Flash Sale" 
                                value={newIdea.title}
                                onChange={(e) => setNewIdea({...newIdea, title: e.target.value})}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea 
                                className="bg-white/5 border-white/10" 
                                placeholder="What's this idea about?"
                                value={newIdea.description}
                                onChange={(e) => setNewIdea({...newIdea, description: e.target.value})}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label>Tag</Label>
                            <Input 
                                className="bg-white/5 border-white/10" 
                                placeholder="e.g. Offer, Product, Viral" 
                                value={newIdea.offerTag}
                                onChange={(e) => setNewIdea({...newIdea, offerTag: e.target.value})}
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Channel</Label>
                                <select 
                                    className="w-full p-2 rounded bg-black border border-white/10 text-white text-sm"
                                    value={newIdea.channel}
                                    onChange={(e) => setNewIdea({...newIdea, channel: e.target.value})}
                                >
                                    <option value="instagram">Instagram</option>
                                    <option value="whatsapp">WhatsApp</option>
                                    <option value="linkedin">LinkedIn</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <Label>Language</Label>
                                <select 
                                    className="w-full p-2 rounded bg-black border border-white/10 text-white text-sm"
                                    value={newIdea.language}
                                    onChange={(e) => setNewIdea({...newIdea, language: e.target.value})}
                                >
                                    <option>English</option>
                                    <option>Hinglish</option>
                                    <option>Hindi</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    <SheetFooter>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white" onClick={handleAddIdea}>Save Idea</Button>
                    </SheetFooter>
                </SheetContent>
             </Sheet>

          </TabsContent>

          {/* GENERATE TAB */}
          <TabsContent value="generate" className="mt-6 space-y-6">
            <div className="grid lg:grid-cols-3 gap-6">
                
                {/* Input Panel */}
                <Card className="lg:col-span-1 h-fit bg-white/5 border-white/10">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-white"><Sparkles className="w-5 h-5 text-purple-400"/> AI Generator</CardTitle>
                        <CardDescription>Create commerce-focused content.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="space-y-2">
                            <Label className="text-gray-300">Content Type</Label>
                            <select 
                                className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus:ring-purple-500"
                                value={genType}
                                onChange={(e) => setGenType(e.target.value)}
                            >
                                <option>Product Post</option>
                                <option>Offer / Promo</option>
                                <option>Testimonial</option>
                                <option>FAQ</option>
                                <option>WhatsApp Broadcast</option>
                                <option>WhatsApp Reply Template</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-300">Channel</Label>
                            <div className="flex gap-2">
                                <Badge 
                                    variant="outline" 
                                    className={`cursor-pointer ${genChannel === 'instagram' ? 'bg-purple-500/20 border-purple-500 text-purple-300' : 'hover:bg-white/10 border-white/10 text-gray-400'}`}
                                    onClick={() => setGenChannel('instagram')}
                                >
                                    Instagram
                                </Badge>
                                <Badge 
                                    variant="outline" 
                                    className={`cursor-pointer ${genChannel === 'whatsapp' ? 'bg-green-500/20 border-green-500 text-green-300' : 'hover:bg-white/10 border-white/10 text-gray-400'}`}
                                    onClick={() => setGenChannel('whatsapp')}
                                >
                                    WhatsApp
                                </Badge>
                                <Badge 
                                    variant="outline" 
                                    className={`cursor-pointer ${genChannel === 'linkedin' ? 'bg-blue-500/20 border-blue-500 text-blue-300' : 'hover:bg-white/10 border-white/10 text-gray-400'}`}
                                    onClick={() => setGenChannel('linkedin')}
                                >
                                    LinkedIn
                                </Badge>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-300">Language</Label>
                            <select className="flex h-10 w-full rounded-md border border-white/10 bg-black px-3 py-2 text-sm text-white focus:ring-purple-500">
                                <option>English</option>
                                <option>Hinglish</option>
                                <option>Hindi</option>
                            </select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-300">Instructions / Topic</Label>
                            <Textarea 
                                placeholder="e.g. Promote our new Vitamin C serum for glow..." 
                                className="min-h-[100px] bg-black border-white/10 text-white placeholder:text-gray-600"
                                value={genInstruction}
                                onChange={(e) => setGenInstruction(e.target.value)}
                            />
                        </div>
                        <Button 
                            className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white shadow-lg shadow-purple-900/20 border-0"
                            onClick={handleGenerate}
                            disabled={isGenerating}
                        >
                            {isGenerating ? <><Loader2 className="w-4 h-4 mr-2 animate-spin"/> Generating...</> : "Generate Content"}
                        </Button>
                    </CardContent>
                </Card>

                {/* Output Panel */}
                <div className="lg:col-span-2 space-y-4">
                     {isGenerating ? (
                         // Skeleton Loading State
                         <div className="space-y-4">
                             {[1, 2].map(i => (
                                 <Card key={i} className="bg-white/5 border-white/10 animate-pulse">
                                     <CardHeader className="h-20 bg-white/5"/>
                                     <CardContent className="h-40"/>
                                 </Card>
                             ))}
                         </div>
                     ) : generatedResults.length > 0 ? (
                         // Results
                         generatedResults.map((result) => (
                            <Card key={result.id} className="border-purple-500/30 bg-purple-500/5 shadow-[0_0_20px_rgba(168,85,247,0.05)]">
                                <CardHeader className="flex flex-row items-center justify-between pb-2">
                                    <div className="space-y-1">
                                        <CardTitle className="text-base text-white">{result.title}</CardTitle>
                                        <CardDescription className="text-purple-300">{result.description}</CardDescription>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="icon" className="hover:bg-white/10 text-gray-400 hover:text-white" onClick={() => { handleGenerate() }}><RefreshCw className="w-4 h-4"/></Button>
                                        <Button variant="ghost" size="icon" className="hover:bg-white/10 text-gray-400 hover:text-white"><Copy className="w-4 h-4"/></Button>
                                    </div>
                                </CardHeader>
                                <CardContent>
                                    <div className="bg-black/50 border border-white/10 rounded-md p-4 text-sm whitespace-pre-wrap text-gray-200 font-mono">
                                        {result.content}
                                    </div>
                                </CardContent>
                                <CardFooter className="flex justify-end gap-2">
                                    <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-gray-300">Edit</Button>
                                    <Button 
                                        size="sm" 
                                        className={cn("transition-all", result.saved ? "bg-green-600 hover:bg-green-700 text-white" : "bg-white text-black hover:bg-gray-200")}
                                        onClick={() => handleSaveToLibrary(result.id, result.content)}
                                        disabled={result.saved}
                                    >
                                        {result.saved ? <><Check className="w-4 h-4 mr-2"/> Saved</> : "Save to Library"}
                                    </Button>
                                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white" onClick={() => handleOpenSchedule(result.id)}>Schedule</Button>
                                </CardFooter>
                            </Card>
                         ))
                     ) : (
                         // Empty State
                         <div className="flex flex-col items-center justify-center h-full text-center p-8 bg-white/5 rounded-lg border border-dashed border-white/10">
                             <Sparkles className="w-12 h-12 text-gray-600 mb-4"/>
                             <h3 className="text-lg font-medium text-white mb-2">Ready to create?</h3>
                             <p className="text-gray-400 max-w-sm">Enter your topic and instructions on the left to generate high-converting content for your brand.</p>
                         </div>
                     )}
                </div>
            </div>
          </TabsContent>

          {/* LIBRARY TAB */}
          <TabsContent value="library" className="mt-6">
             <div className="flex gap-2 mb-4">
                <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5 text-gray-300"><Filter className="w-4 h-4 mr-2"/> Filter</Button>
                <Input className="max-w-[300px] h-9 bg-black border-white/10 text-white placeholder:text-gray-600" placeholder="Search library..."/>
             </div>

             <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {library.map((item) => (
                    <Card key={item.id} className="group bg-white/5 border-white/10 hover:border-purple-500/50 transition-all cursor-pointer" onClick={() => handleOpenEdit(item)}>
                    <CardHeader className="p-4 pb-2 flex flex-row items-start justify-between space-y-0">
                        <Badge variant="secondary" className="capitalize bg-white/10 text-gray-300">{item.channel}</Badge>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-white">
                        <MoreHorizontal className="w-4 h-4" />
                        </Button>
                    </CardHeader>
                    <CardContent className="p-4 pt-2 space-y-3">
                        <div className="flex justify-between items-start">
                             <h3 className="font-medium line-clamp-1 text-white">{item.title}</h3>
                             {item.type && <Badge variant="outline" className="text-[10px] border-white/20 text-gray-400">{item.type}</Badge>}
                        </div>
                        <p className="text-sm text-gray-400 line-clamp-3 bg-black/30 p-2 rounded-md italic border border-white/5">
                        "{item.content}"
                        </p>
                        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2">
                        <span className={item.status === 'published' ? 'text-green-400 font-medium' : item.status === 'scheduled' ? 'text-blue-400 font-medium' : ''}>
                            {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                        <span>{item.language}</span>
                        </div>
                    </CardContent>
                    </Card>
                ))}
             </div>
          </TabsContent>
        </Tabs>

        {/* Schedule Dialog */}
        <Dialog open={isScheduleDialogOpen} onOpenChange={setIsScheduleDialogOpen}>
            <DialogContent className="bg-black border border-white/10 text-white">
                <DialogHeader>
                    <DialogTitle>Schedule Post</DialogTitle>
                    <DialogDescription>Pick a date and time to publish this content.</DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Date</Label>
                            <Input type="date" className="bg-white/5 border-white/10" />
                        </div>
                        <div className="space-y-2">
                            <Label>Time</Label>
                            <Input type="time" className="bg-white/5 border-white/10" />
                        </div>
                    </div>
                    <div className="space-y-2">
                         <Label>Channel</Label>
                         <select className="w-full p-2 rounded bg-black border border-white/10 text-white text-sm">
                             <option>Instagram</option>
                             <option>WhatsApp</option>
                         </select>
                    </div>
                </div>
                <DialogFooter>
                    <Button variant="ghost" onClick={() => setIsScheduleDialogOpen(false)} className="hover:bg-white/10">Cancel</Button>
                    <Button onClick={handleConfirmSchedule} className="bg-purple-600 hover:bg-purple-700 text-white">Schedule</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>

        {/* Library Edit Drawer */}
        <Sheet open={isEditDrawerOpen} onOpenChange={setIsEditDrawerOpen}>
            <SheetContent className="bg-black border-l border-white/10 text-white sm:max-w-md">
                <SheetHeader>
                    <SheetTitle className="text-white">Edit Content</SheetTitle>
                    <SheetDescription>Make changes to your saved content.</SheetDescription>
                </SheetHeader>
                {editingContent && (
                    <div className="space-y-4 py-6">
                         <div className="space-y-2">
                            <Label>Title</Label>
                            <Input 
                                className="bg-white/5 border-white/10" 
                                value={editingContent.title}
                                onChange={(e) => setEditingContent({...editingContent, title: e.target.value})}
                            />
                        </div>
                         <div className="space-y-2">
                            <Label>Content</Label>
                            <Textarea 
                                className="bg-white/5 border-white/10 min-h-[200px]" 
                                value={editingContent.content}
                                onChange={(e) => setEditingContent({...editingContent, content: e.target.value})}
                            />
                        </div>
                        <div className="flex gap-2 justify-end pt-4">
                            <Button variant="destructive" size="sm" onClick={() => handleDeleteContent(editingContent.id)}>Delete</Button>
                            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5" onClick={() => { setIsEditDrawerOpen(false); handleOpenSchedule(editingContent.id); }}>Schedule</Button>
                            <Button size="sm" className="bg-purple-600 hover:bg-purple-700" onClick={handleSaveEdit}>Save Changes</Button>
                        </div>
                    </div>
                )}
            </SheetContent>
        </Sheet>

        <UpgradeModal open={isUpgradeModalOpen} onOpenChange={setIsUpgradeModalOpen} />

      </div>
    </AppLayout>
  );
}
