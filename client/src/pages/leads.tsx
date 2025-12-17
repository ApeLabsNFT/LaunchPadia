import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Send, CheckCircle2, XCircle, MoreVertical, Sparkles, MessageSquare, AlertCircle, Trash2, Archive } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export default function Leads() {
  const queryClient = useQueryClient();
  const [activeFilter, setActiveFilter] = useState<string | null>(null);
  const [replyText, setReplyText] = useState("");
  const [isRegenerating, setIsRegenerating] = useState(false);
  const [isArchiveDialogOpen, setIsArchiveDialogOpen] = useState(false);
  const replyInputRef = useRef<HTMLTextAreaElement>(null);

  const { data: leads = [] } = useQuery({
    queryKey: ['leads'],
    queryFn: async () => {
      const res = await fetch('/api/leads');
      if (!res.ok) throw new Error('Failed to fetch leads');
      return res.json();
    }
  });

  const [selectedLead, setSelectedLead] = useState<any>(null);

  useEffect(() => {
    if (leads.length > 0 && !selectedLead) {
      setSelectedLead(leads[0]);
    }
  }, [leads]);

  const updateLeadMutation = useMutation({
    mutationFn: async ({ id, data }: any) => {
      const res = await fetch(`/api/leads/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update lead');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
    }
  });

  const generateReplyMutation = useMutation({
    mutationFn: async (leadId: string) => {
      const res = await fetch('/api/generate-reply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ leadId })
      });
      if (!res.ok) throw new Error('Failed to generate reply');
      return res.json();
    },
    onSuccess: (data) => {
      if (selectedLead) {
        setSelectedLead({ ...selectedLead, suggestedReply: data.reply });
      }
      toast({ title: "New reply generated", description: "AI has refreshed the suggestion." });
    }
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const intent = params.get("intent");
    const leadId = params.get("leadId");
    const action = params.get("action");

    if (intent === "high") {
        setActiveFilter("high");
        const highIntentLead = leads.find((l: any) => l.intent === "high");
        if (highIntentLead) setSelectedLead(highIntentLead);
    }

    if (leadId) {
        const lead = leads.find((l: any) => l.id === leadId);
        if (lead) setSelectedLead(lead);
    }

    if (action === "reply" && replyInputRef.current) {
        setTimeout(() => replyInputRef.current?.focus(), 100);
    }

  }, [leads]);

  const filteredLeads = activeFilter === "high" 
    ? leads.filter((l: any) => l.intent === "high")
    : leads;

  const handleInsertReply = () => {
      if (selectedLead.suggestedReply) {
          setReplyText(selectedLead.suggestedReply);
          setTimeout(() => {
             replyInputRef.current?.focus();
             // Set cursor to end (simple workaround)
             if (replyInputRef.current) replyInputRef.current.selectionStart = replyInputRef.current.value.length;
          }, 50);
      }
  };

  const handleRegenerateReply = () => {
      if (selectedLead?.id) {
        setIsRegenerating(true);
        generateReplyMutation.mutate(selectedLead.id);
        setTimeout(() => setIsRegenerating(false), 1000);
      }
  };

  const handleSendReply = () => {
      if(!replyText.trim() || !selectedLead) return;
      
      updateLeadMutation.mutate({
        id: selectedLead.id,
        data: { status: 'replied' }
      });
      
      toast({ title: "Reply Sent", description: "Marked as replied." });
      setReplyText("");
  };

  const handleArchiveLead = () => {
      if (selectedLead) {
        updateLeadMutation.mutate({
          id: selectedLead.id,
          data: { status: 'ignored' }
        });
      }
      setIsArchiveDialogOpen(false);
      toast({ title: "Archived", description: "Lead moved to ignored list." });
  };

  if (leads.length === 0) {
    return (
      <AppLayout>
        <div className="h-[calc(100vh-8rem)] flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-3xl font-bold font-display tracking-tight text-white">Lead Inbox</h2>
              <p className="text-muted-foreground mt-1">Manage inquiries and orders from all channels.</p>
            </div>
          </div>
          <Card className="flex-1 flex items-center justify-center shadow-lg border-white/10 bg-white/5 backdrop-blur-sm">
            <div className="text-center p-12 max-w-md">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mx-auto mb-6">
                <MessageSquare className="w-8 h-8 text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">No Leads Yet</h3>
              <p className="text-gray-400 mb-6">
                Connect your Instagram, Facebook, or WhatsApp Business accounts to start receiving customer inquiries here.
              </p>
              <p className="text-sm text-gray-500">
                Coming soon: Social media integrations to automatically sync your DMs and comments.
              </p>
            </div>
          </Card>
        </div>
      </AppLayout>
    );
  }

  if (!selectedLead) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <p className="text-gray-400">Loading leads...</p>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="flex items-center justify-between mb-6">
           <div>
            <h2 className="text-3xl font-bold font-display tracking-tight text-white">Lead Inbox</h2>
            <p className="text-muted-foreground mt-1">Manage inquiries and orders from all channels.</p>
          </div>
        </div>

        <Card className="flex-1 flex overflow-hidden shadow-lg border-white/10 bg-white/5 backdrop-blur-sm">
          {/* Lead List */}
          <div className="w-full md:w-80 lg:w-96 border-r border-white/10 flex flex-col bg-black/40">
            <div className="p-4 border-b border-white/10 space-y-3">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search leads..." className="pl-9 bg-black/50 border-white/10 text-white placeholder:text-gray-500" />
              </div>
              {activeFilter === "high" && (
                <div className="flex items-center justify-between text-xs">
                    <span className="text-green-400 font-medium">Filtering by: High Intent</span>
                    <Button variant="ghost" size="sm" className="h-5 px-2 text-[10px] text-gray-400" onClick={() => setActiveFilter(null)}>Clear</Button>
                </div>
              )}
            </div>
            <div className="flex-1 overflow-y-auto">
              {filteredLeads.length > 0 ? (
                filteredLeads.map((lead) => (
                    <div 
                    key={lead.id} 
                    className={`p-4 border-b border-white/10 cursor-pointer hover:bg-white/5 transition-colors ${selectedLead.id === lead.id ? 'bg-white/10 border-l-4 border-l-purple-500' : 'border-l-4 border-l-transparent'}`}
                    onClick={() => { setSelectedLead(lead); setReplyText(""); }}
                    >
                    <div className="flex justify-between items-start mb-1">
                        <span className="font-semibold text-sm text-white">{lead.sender}</span>
                        <span className="text-xs text-muted-foreground">{new Date(lead.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-gray-400 line-clamp-2">{lead.text}</p>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <Badge variant="outline" className="text-[10px] h-5 px-1.5 capitalize border-white/20 text-gray-400">{lead.platform}</Badge>
                        {lead.intent === 'high' && <Badge className="text-[10px] h-5 px-1.5 bg-green-500/20 text-green-400 border-green-500/30 shadow-none hover:bg-green-500/30">High Intent</Badge>}
                        {lead.type === 'price_query' && <Badge variant="secondary" className="text-[10px] h-5 px-1.5 bg-white/10 text-gray-300 hover:bg-white/20">Price Query</Badge>}
                        {lead.type === 'complaint' && <Badge variant="destructive" className="text-[10px] h-5 px-1.5 bg-red-500/20 text-red-400 border-red-500/30 shadow-none hover:bg-red-500/30">Complaint</Badge>}
                    </div>
                    </div>
                ))
              ) : (
                <div className="p-8 text-center text-muted-foreground text-sm">
                    No leads found matching your filters.
                </div>
              )}
            </div>
          </div>

          {/* Lead Detail */}
          <div className="flex-1 flex flex-col bg-black/20">
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-400 font-bold text-lg border border-purple-500/30">
                  {selectedLead.platform === 'whatsapp' ? <MessageSquare className="w-5 h-5"/> : selectedLead.sender[0]}
                </div>
                <div>
                  <h3 className="font-semibold text-white">{selectedLead.sender}</h3>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    via <span className="capitalize text-gray-300">{selectedLead.platform}</span> • <span className="capitalize text-gray-300">{selectedLead.type.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                 <Button variant="ghost" size="icon" className="hover:bg-white/10 text-gray-400 hover:text-white" onClick={() => toast({ title: "Marked as Read", description: "Lead status updated." })}><CheckCircle2 className="w-5 h-5 text-green-500" /></Button>
                 
                 <Dialog open={isArchiveDialogOpen} onOpenChange={setIsArchiveDialogOpen}>
                    <DialogTrigger asChild>
                        <Button variant="ghost" size="icon" className="hover:bg-white/10 text-gray-400 hover:text-white"><XCircle className="w-5 h-5" /></Button>
                    </DialogTrigger>
                    <DialogContent className="bg-black border border-white/10 text-white">
                        <DialogHeader>
                            <DialogTitle>Ignore Lead?</DialogTitle>
                            <DialogDescription>This will move the conversation to the ignored folder.</DialogDescription>
                        </DialogHeader>
                        <DialogFooter>
                            <Button variant="ghost" onClick={() => setIsArchiveDialogOpen(false)} className="hover:bg-white/10">Cancel</Button>
                            <Button variant="destructive" onClick={handleArchiveLead}>Ignore Lead</Button>
                        </DialogFooter>
                    </DialogContent>
                 </Dialog>

                 <Button variant="ghost" size="icon" className="hover:bg-white/10 text-gray-400 hover:text-white"><MoreVertical className="w-5 h-5" /></Button>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto">
              <div className="flex flex-col gap-4">
                {/* Customer Message */}
                <div className="self-start max-w-[80%] bg-white/10 border border-white/10 p-4 rounded-2xl rounded-tl-none shadow-sm">
                  <p className="text-sm text-gray-200">{selectedLead.text}</p>
                  <div className="mt-2 text-xs text-muted-foreground text-right">
                    {new Date(selectedLead.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>

                {/* AI Analysis / Context */}
                {selectedLead.intent === 'high' && (
                    <div className="self-center bg-green-500/10 text-green-400 border border-green-500/30 text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        High purchase intent detected: "Price Query"
                    </div>
                )}
                 {selectedLead.type === 'complaint' && (
                    <div className="self-center bg-red-500/10 text-red-400 border border-red-500/30 text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                        <AlertCircle className="w-3 h-3" />
                        Priority: Complaint requires immediate attention
                    </div>
                )}
              </div>
            </div>

            <div className="p-4 bg-white/5 border-t border-white/10">
              {selectedLead.suggestedReply && (
                 <div className="mb-4 p-3 bg-indigo-500/10 border border-indigo-500/30 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-semibold text-indigo-300 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Suggested Reply
                        </p>
                    </div>
                    <p className="text-sm text-indigo-100">{selectedLead.suggestedReply}</p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" variant="outline" className="h-7 text-xs bg-black border-indigo-500/30 hover:bg-indigo-500/20 text-indigo-200" onClick={handleInsertReply}>Insert</Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-indigo-400 hover:text-indigo-300 hover:bg-indigo-500/10" onClick={handleRegenerateReply} disabled={isRegenerating}>
                          {isRegenerating ? "Regenerating..." : "Regenerate"}
                      </Button>
                    </div>
                 </div>
              )}
              <div className="flex gap-2">
                <Textarea 
                    ref={replyInputRef} 
                    placeholder="Type your reply..." 
                    className="min-h-[50px] resize-none bg-black/50 border-white/10 text-white placeholder:text-gray-500" 
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                />
                <Button size="icon" className="h-[50px] w-[50px] shrink-0 bg-white text-black hover:bg-gray-200" onClick={handleSendReply}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </AppLayout>
  );
}
