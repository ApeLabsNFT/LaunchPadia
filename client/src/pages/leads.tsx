import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { SEED_LEADS } from "@/lib/mock-data";
import { Search, Send, CheckCircle2, XCircle, MoreVertical, Sparkles, MessageSquare, AlertCircle } from "lucide-react";
import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";

export default function Leads() {
  const [selectedLead, setSelectedLead] = useState(SEED_LEADS[0]);

  return (
    <AppLayout>
      <div className="h-[calc(100vh-8rem)] flex flex-col">
        <div className="flex items-center justify-between mb-6">
           <div>
            <h2 className="text-3xl font-bold font-display tracking-tight">Lead Inbox</h2>
            <p className="text-muted-foreground mt-1">Manage inquiries and orders from all channels.</p>
          </div>
        </div>

        <Card className="flex-1 flex overflow-hidden shadow-lg border-0 bg-background">
          {/* Lead List */}
          <div className="w-full md:w-80 lg:w-96 border-r flex flex-col bg-muted/10">
            <div className="p-4 border-b">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search leads..." className="pl-9 bg-background" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {SEED_LEADS.map((lead) => (
                <div 
                  key={lead.id} 
                  className={`p-4 border-b cursor-pointer hover:bg-muted/50 transition-colors ${selectedLead.id === lead.id ? 'bg-muted/50 border-l-4 border-l-primary' : 'border-l-4 border-l-transparent'}`}
                  onClick={() => setSelectedLead(lead)}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-semibold text-sm">{lead.sender}</span>
                    <span className="text-xs text-muted-foreground">{new Date(lead.date).toLocaleDateString()}</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{lead.text}</p>
                  <div className="flex items-center gap-2 mt-2 flex-wrap">
                    <Badge variant="outline" className="text-[10px] h-5 px-1.5 capitalize">{lead.platform}</Badge>
                     {lead.intent === 'high' && <Badge className="text-[10px] h-5 px-1.5 bg-green-100 text-green-700 hover:bg-green-200 border-green-200 shadow-none">High Intent</Badge>}
                     {lead.type === 'price_query' && <Badge variant="secondary" className="text-[10px] h-5 px-1.5">Price Query</Badge>}
                     {lead.type === 'complaint' && <Badge variant="destructive" className="text-[10px] h-5 px-1.5 bg-red-100 text-red-700 border-red-200 shadow-none hover:bg-red-200">Complaint</Badge>}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Lead Detail */}
          <div className="flex-1 flex flex-col">
            <div className="p-6 border-b flex justify-between items-center bg-background">
              <div className="flex items-center gap-4">
                 <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-lg">
                  {selectedLead.platform === 'whatsapp' ? <MessageSquare className="w-5 h-5"/> : selectedLead.sender[0]}
                </div>
                <div>
                  <h3 className="font-semibold">{selectedLead.sender}</h3>
                  <div className="text-xs text-muted-foreground flex items-center gap-2">
                    via <span className="capitalize">{selectedLead.platform}</span> • <span className="capitalize">{selectedLead.type.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                 <Button variant="ghost" size="icon"><CheckCircle2 className="w-5 h-5 text-green-600" /></Button>
                 <Button variant="ghost" size="icon"><XCircle className="w-5 h-5 text-muted-foreground" /></Button>
                 <Button variant="ghost" size="icon"><MoreVertical className="w-5 h-5 text-muted-foreground" /></Button>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto bg-muted/5">
              <div className="flex flex-col gap-4">
                {/* Customer Message */}
                <div className="self-start max-w-[80%] bg-white dark:bg-card border p-4 rounded-2xl rounded-tl-none shadow-sm">
                  <p className="text-sm">{selectedLead.text}</p>
                  <div className="mt-2 text-xs text-muted-foreground text-right">
                    {new Date(selectedLead.date).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </div>
                </div>

                {/* AI Analysis / Context */}
                {selectedLead.intent === 'high' && (
                    <div className="self-center bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-300 text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3" />
                        High purchase intent detected: "Price Query"
                    </div>
                )}
                 {selectedLead.type === 'complaint' && (
                    <div className="self-center bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-300 text-xs px-3 py-1 rounded-full flex items-center gap-1.5">
                        <AlertCircle className="w-3 h-3" />
                        Priority: Complaint requires immediate attention
                    </div>
                )}
              </div>
            </div>

            <div className="p-4 bg-background border-t">
              {selectedLead.suggestedReply && (
                 <div className="mb-4 p-3 bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-900 rounded-lg">
                    <div className="flex justify-between items-start mb-1">
                        <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1">
                            <Sparkles className="w-3 h-3" /> Suggested Reply
                        </p>
                    </div>
                    <p className="text-sm text-indigo-900 dark:text-indigo-200">{selectedLead.suggestedReply}</p>
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" variant="outline" className="h-7 text-xs bg-white dark:bg-black border-indigo-200">Insert</Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs text-indigo-600 hover:text-indigo-700 hover:bg-indigo-100">Regenerate</Button>
                    </div>
                 </div>
              )}
              <div className="flex gap-2">
                <Textarea placeholder="Type your reply..." className="min-h-[50px] resize-none" />
                <Button size="icon" className="h-[50px] w-[50px] shrink-0">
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
