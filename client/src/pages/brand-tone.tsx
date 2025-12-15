import { AppLayout } from "@/components/layout/AppLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Plus, Trash2, Save, X, Loader2 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function BrandTone() {
  const queryClient = useQueryClient();
  const [isDirty, setIsDirty] = useState(false);
  const [isSampleDialogOpen, setIsSampleDialogOpen] = useState(false);
  const [newSample, setNewSample] = useState("");

  const { data: brandProfile, isLoading } = useQuery({
    queryKey: ['brand-profile'],
    queryFn: async () => {
      const res = await fetch('/api/brand-profile');
      if (!res.ok) throw new Error('Failed to fetch brand profile');
      return res.json();
    }
  });

  const [profile, setProfile] = useState(brandProfile || {
    name: "",
    website: "",
    tagline: "",
    description: "",
    icp: ""
  });
  const [tone, setTone] = useState(brandProfile?.tone || { formal: 30, storytelling: 50, emojis: 70 });
  const [samples, setSamples] = useState<string[]>(brandProfile?.toneSamples || []);

  useEffect(() => {
    if (brandProfile) {
      setProfile(brandProfile);
      setTone(brandProfile.tone || { formal: 30, storytelling: 50, emojis: 70 });
      setSamples(brandProfile.toneSamples || []);
    }
  }, [brandProfile]);

  const saveMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/brand-profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to save brand profile');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['brand-profile'] });
      setIsDirty(false);
      toast({ title: "Brand profile updated", description: "Your brand identity has been saved." });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save brand profile.", variant: "destructive" });
    }
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleToneChange = (field: string, value: number[]) => {
    setTone(prev => ({ ...prev, [field]: value[0] }));
    // Tone changes are saved separately via "Save Tone Settings" button as per requirement
  };

  const saveProfile = () => {
    if (!profile.name || !profile.website) {
      toast({ title: "Error", description: "Brand Name and Website are required.", variant: "destructive" });
      return;
    }

    saveMutation.mutate({
      ...profile,
      tone,
      toneSamples: samples
    });
  };

  const cancelChanges = () => {
    if (brandProfile) {
      setProfile(brandProfile);
      setTone(brandProfile.tone || { formal: 30, storytelling: 50, emojis: 70 });
      setSamples(brandProfile.toneSamples || []);
    }
    setIsDirty(false);
    toast({ title: "Changes reverted", description: "Profile reset to last saved state." });
  };

  const saveTone = () => {
    saveMutation.mutate({
      ...profile,
      tone,
      toneSamples: samples
    });
  };

  const addSample = () => {
    if (!newSample.trim()) return;
    setSamples([newSample, ...samples]);
    setNewSample("");
    setIsSampleDialogOpen(false);
    toast({ title: "Sample added", description: "New tone sample saved." });
  };

  const deleteSample = (index: number) => {
    const newSamples = [...samples];
    newSamples.splice(index, 1);
    setSamples(newSamples);
    toast({ title: "Sample deleted", description: "Tone sample removed." });
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-96">
          <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="space-y-6 pb-20">
        <div>
          <h2 className="text-3xl font-bold font-display tracking-tight text-white">Brand & Tone</h2>
          <p className="text-muted-foreground mt-1">Manage your brand identity and AI voice settings.</p>
        </div>

        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-2 max-w-[400px] bg-white/5">
            <TabsTrigger value="profile" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Brand Profile</TabsTrigger>
            <TabsTrigger value="tone" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Tone of Voice</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="mt-6 space-y-6">
            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Core Identity</CardTitle>
                <CardDescription>The basics of your brand used for content generation.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label className="text-gray-300">Brand Name</Label>
                    <Input 
                        value={profile.name} 
                        onChange={(e) => handleProfileChange('name', e.target.value)}
                        className="bg-black/50 border-white/10 text-white" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-gray-300">Website</Label>
                    <Input 
                        value={profile.website} 
                        onChange={(e) => handleProfileChange('website', e.target.value)}
                        className="bg-black/50 border-white/10 text-white" 
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Tagline</Label>
                  <Input 
                    value={profile.tagline} 
                    onChange={(e) => handleProfileChange('tagline', e.target.value)}
                    className="bg-black/50 border-white/10 text-white" 
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-gray-300">Description</Label>
                  <Textarea 
                    value={profile.description} 
                    onChange={(e) => handleProfileChange('description', e.target.value)}
                    className="min-h-[100px] bg-black/50 border-white/10 text-white" 
                   />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Target Audience</CardTitle>
                <CardDescription>Who are we talking to?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-gray-300">Ideal Customer Profile (ICP)</Label>
                  <Textarea 
                    value={profile.icp} 
                    onChange={(e) => handleProfileChange('icp', e.target.value)}
                    className="min-h-[80px] bg-black/50 border-white/10 text-white" 
                  />
                </div>
              </CardContent>
            </Card>
            
            {/* Sticky Footer for Dirty State */}
            {isDirty && (
                <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 animate-in slide-in-from-bottom-10 fade-in duration-300 z-50">
                    <Card className="bg-gray-900 border-purple-500/50 shadow-lg shadow-purple-900/20">
                        <CardContent className="p-4 flex items-center justify-between">
                            <span className="text-white font-medium pl-2">You have unsaved changes</span>
                            <div className="flex gap-2">
                                <Button variant="ghost" onClick={cancelChanges} className="text-gray-400 hover:text-white hover:bg-white/10">
                                    Cancel
                                </Button>
                                <Button onClick={saveProfile} className="bg-purple-600 hover:bg-purple-700 text-white">
                                    Save Changes
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
          </TabsContent>

          <TabsContent value="tone" className="mt-6 space-y-6">
             <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-white">Voice Settings</CardTitle>
                <CardDescription>Adjust how the AI sounds when writing for you.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-8">
                <div className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Casual</span>
                      <span>Formal</span>
                    </div>
                    <Slider 
                        value={[tone.formal]} 
                        onValueChange={(val) => handleToneChange('formal', val)}
                        max={100} step={1} className="py-2" 
                    />
                    <p className="text-xs text-muted-foreground text-right">Current: {tone.formal}% Formal</p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Direct / Concise</span>
                      <span>Storytelling</span>
                    </div>
                    <Slider 
                        value={[tone.storytelling]} 
                        onValueChange={(val) => handleToneChange('storytelling', val)}
                        max={100} step={1} className="py-2" 
                    />
                    <p className="text-xs text-muted-foreground text-right">Current: {tone.storytelling}% Storytelling</p>
                  </div>

                   <div className="space-y-3">
                    <div className="flex justify-between text-sm font-medium text-gray-300">
                      <span>Professional (No Emojis)</span>
                      <span>Emoji Friendly 🚀</span>
                    </div>
                    <Slider 
                        value={[tone.emojis]} 
                        onValueChange={(val) => handleToneChange('emojis', val)}
                        max={100} step={1} className="py-2" 
                    />
                     <p className="text-xs text-muted-foreground text-right">Current: {tone.emojis}% Emojis</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-white">Tone Samples</CardTitle>
                  <CardDescription>Examples of your writing style for the AI to learn from.</CardDescription>
                </div>
                
                <Dialog open={isSampleDialogOpen} onOpenChange={setIsSampleDialogOpen}>
                  <DialogTrigger asChild>
                    <Button size="sm" variant="outline" className="border-white/10 hover:bg-white/5 hover:text-white">
                        <Plus className="w-4 h-4 mr-2"/> Add Sample
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="bg-black border border-white/10 text-white sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add Tone Sample</DialogTitle>
                      <DialogDescription>
                        Paste a caption, WhatsApp reply, or DM that represents your brand voice perfectly.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid gap-2">
                        <Label htmlFor="sample">Sample Text</Label>
                        <Textarea 
                            id="sample" 
                            placeholder="Hey guys! Just wanted to share..." 
                            className="col-span-3 bg-white/5 border-white/10 min-h-[100px]"
                            value={newSample}
                            onChange={(e) => setNewSample(e.target.value)}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="ghost" onClick={() => setIsSampleDialogOpen(false)} className="hover:bg-white/10">Cancel</Button>
                      <Button onClick={addSample} className="bg-purple-600 hover:bg-purple-700 text-white">Save Sample</Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>

              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {samples.map((sample, i) => (
                    <div key={i} className="flex gap-4 p-4 border border-white/10 rounded-lg bg-black/30 items-start group">
                      <div className="flex-1">
                        <p className="text-sm text-gray-400 italic">"{sample}"</p>
                      </div>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => deleteSample(i)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white/10 text-gray-400 hover:text-white"
                      >
                        <Trash2 className="w-4 h-4 text-red-400" />
                      </Button>
                    </div>
                  ))}
                  {samples.length === 0 && (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                        No samples added yet. Add some to help the AI sound like you.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
             <div className="flex justify-end sticky bottom-6 z-40">
              <Button onClick={saveTone} className="bg-white text-black hover:bg-gray-200 shadow-lg shadow-black/50">Save Tone Settings</Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
}
