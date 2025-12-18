import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { ArrowRight, ArrowLeft, Check, Rocket, ShoppingBag, Building2, Users, Mic2, Sparkles, Loader2, ChevronDown, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Slider } from "@/components/ui/slider";
import { apiRequest } from "@/lib/queryClient";
import { SUPPORTED_LANGUAGES } from "@shared/languages";
import { INDUSTRY_GROUPS, getIndustryLabel } from "@shared/industries";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";

const stepInfo = [
  { icon: Building2, label: "Brand" },
  { icon: ShoppingBag, label: "Products" },
  { icon: Users, label: "Audience" },
  { icon: Mic2, label: "Voice" },
  { icon: Sparkles, label: "Finish" },
];


const languageOptions = SUPPORTED_LANGUAGES.filter(lang => !lang.isCodeMix);

const channels = [
  { id: "whatsapp", name: "WhatsApp", defaultChecked: true },
  { id: "instagram", name: "Instagram", defaultChecked: true },
  { id: "facebook", name: "Facebook", defaultChecked: false },
  { id: "linkedin", name: "LinkedIn", defaultChecked: false },
  { id: "website", name: "Website/Blog", defaultChecked: false },
];

export default function Onboarding() {
  const [step, setStep] = useState(1);
  const queryClient = useQueryClient();
  
  // Form state
  const [brandName, setBrandName] = useState("");
  const [description, setDescription] = useState("");
  const [industry, setIndustry] = useState("beauty_personal_care");
  const [customIndustry, setCustomIndustry] = useState("");
  const [industryOpen, setIndustryOpen] = useState(false);
  const [locations, setLocations] = useState("");
  const [products, setProducts] = useState("");
  const [offers, setOffers] = useState("");
  const [pricePosition, setPricePosition] = useState("mid");
  const [differentiator, setDifferentiator] = useState("");
  const [icp, setIcp] = useState("");
  const [language, setLanguage] = useState("English");
  const [selectedChannels, setSelectedChannels] = useState<string[]>(["whatsapp", "instagram"]);
  const [allowCodeMix, setAllowCodeMix] = useState(true);
  const [sampleContent, setSampleContent] = useState("");
  const [toneFormal, setToneFormal] = useState([20]);
  const [toneStorytelling, setToneStorytelling] = useState([80]);
  const [toneEmojis, setToneEmojis] = useState([90]);
  // Social links
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [instagramUrl, setInstagramUrl] = useState("");
  const [facebookUrl, setFacebookUrl] = useState("");
  const [whatsappNumber, setWhatsappNumber] = useState("");

  const saveBrandMutation = useMutation({
    mutationFn: async () => {
      const finalIndustry = industry === "other" ? customIndustry : getIndustryLabel(industry);
      const profileData = {
        name: brandName || "My Brand",
        industry: finalIndustry,
        description,
        website: websiteUrl,
        tagline: differentiator,
        icp,
        languages: allowCodeMix ? [language, "Hinglish"] : [language],
        products: products.split(/[,\n]/).map(p => p.trim()).filter(Boolean),
        offers: offers.split(/[,\n]/).map(o => o.trim()).filter(Boolean),
        toneFormal: toneFormal[0],
        tonePlayful: 50,
        toneStorytelling: toneStorytelling[0],
        toneEmojis: toneEmojis[0],
        writingSamples: sampleContent ? [sampleContent] : [],
        instagramUrl,
        facebookUrl,
        whatsappNumber,
        onboardingComplete: true,
      };
      return apiRequest("POST", "/api/brand-profile", profileData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/brand-profile"] });
    },
    onError: (error) => {
      console.error("Failed to save brand profile:", error);
    }
  });

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);
  
  const finishOnboarding = () => {
    saveBrandMutation.mutate();
  };

  const toggleChannel = (channelId: string) => {
    setSelectedChannels(prev => 
      prev.includes(channelId) 
        ? prev.filter(c => c !== channelId)
        : [...prev, channelId]
    );
  };

  const isSubmitting = saveBrandMutation.isPending;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-purple-950/20 flex flex-col items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-2xl">
        <div className="mb-8 text-center">
          <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl mx-auto flex items-center justify-center text-white text-2xl font-bold mb-4 shadow-xl shadow-purple-500/25">
            L
          </div>
          <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight mb-2 text-white" data-testid="text-onboarding-title">
            Welcome to LaunchPadia
          </h1>
          <p className="text-muted-foreground text-lg">Let's set up your growth workspace</p>
        </div>

        <div className="flex items-center justify-center mb-10 px-4">
          {stepInfo.map((s, i) => {
            const stepNum = i + 1;
            const isActive = step === stepNum;
            const isCompleted = step > stepNum;
            const Icon = s.icon;
            
            return (
              <div key={i} className="flex items-center">
                <div className="flex flex-col items-center gap-2">
                  <div 
                    className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center text-sm font-medium transition-all duration-300 ${
                      isCompleted 
                        ? "bg-green-500 text-white shadow-lg shadow-green-500/25" 
                        : isActive 
                          ? "bg-purple-600 text-white shadow-lg shadow-purple-500/30 ring-2 ring-purple-400/50 ring-offset-2 ring-offset-background" 
                          : "bg-white/5 border border-white/10 text-muted-foreground"
                    }`}
                    data-testid={`step-indicator-${stepNum}`}
                  >
                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span className={`text-xs font-medium hidden md:block ${isActive ? "text-white" : "text-muted-foreground"}`}>
                    {s.label}
                  </span>
                </div>
                {i < 4 && (
                  <div 
                    className={`w-8 md:w-16 h-[2px] mx-1 md:mx-2 transition-colors duration-300 ${
                      step > stepNum ? "bg-green-500" : "bg-white/10"
                    }`} 
                  />
                )}
              </div>
            );
          })}
        </div>

        <Card className="shadow-2xl border-white/10 bg-white/[0.03] backdrop-blur-xl overflow-hidden" data-testid="card-onboarding">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center">
                      <Building2 className="w-4 h-4 text-purple-400" />
                    </div>
                    <CardTitle className="text-xl">Brand Basics</CardTitle>
                  </div>
                  <CardDescription className="text-base">Tell us about your business to personalize your experience.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="brandName" className="text-sm font-medium">Brand Name</Label>
                    <Input 
                      id="brandName" 
                      placeholder="e.g. Lumina Organics"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                      data-testid="input-brand-name"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm font-medium">What do you sell?</Label>
                    <Input 
                      id="description" 
                      placeholder="Short description e.g. Organic skincare for Indian skin"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                      data-testid="input-description"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">Industry</Label>
                    <Popover open={industryOpen} onOpenChange={setIndustryOpen}>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          role="combobox"
                          aria-expanded={industryOpen}
                          className="w-full h-11 justify-between bg-white/5 border-white/10 hover:bg-white/10 focus:ring-purple-500/20 text-left font-normal"
                          data-testid="select-industry"
                        >
                          {industry === "other" 
                            ? (customIndustry || "Other (specify below)") 
                            : getIndustryLabel(industry)}
                          <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-[350px] p-0" align="start">
                        <Command>
                          <CommandInput placeholder="Search industries..." className="h-10" />
                          <CommandList className="max-h-[300px]">
                            <CommandEmpty>No industry found.</CommandEmpty>
                            {INDUSTRY_GROUPS.map((group) => (
                              <CommandGroup key={group.id} heading={group.label}>
                                {group.industries.map((ind) => (
                                  <CommandItem
                                    key={ind.id}
                                    value={ind.label}
                                    onSelect={() => {
                                      setIndustry(ind.id);
                                      if (ind.id !== "other") setCustomIndustry("");
                                      setIndustryOpen(false);
                                    }}
                                    data-testid={`industry-option-${ind.id}`}
                                  >
                                    <Check
                                      className={cn(
                                        "mr-2 h-4 w-4",
                                        industry === ind.id ? "opacity-100" : "opacity-0"
                                      )}
                                    />
                                    {ind.label}
                                  </CommandItem>
                                ))}
                              </CommandGroup>
                            ))}
                          </CommandList>
                        </Command>
                      </PopoverContent>
                    </Popover>
                    {industry === "other" && (
                      <Input
                        placeholder="Enter your industry..."
                        value={customIndustry}
                        onChange={(e) => setCustomIndustry(e.target.value)}
                        className="mt-2 h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors"
                        data-testid="input-custom-industry"
                      />
                    )}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="locations" className="text-sm font-medium">Target Locations</Label>
                    <Input 
                      id="locations" 
                      placeholder="e.g. Mumbai, Delhi, Pan-India"
                      value={locations}
                      onChange={(e) => setLocations(e.target.value)}
                      className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                      data-testid="input-locations"
                    />
                  </div>
                  <Separator className="my-4 bg-white/10" />
                  <p className="text-sm text-muted-foreground mb-3">Social & Online Presence</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="website" className="text-sm font-medium">Website URL</Label>
                      <Input 
                        id="website" 
                        placeholder="https://yourbrand.com"
                        value={websiteUrl}
                        onChange={(e) => setWebsiteUrl(e.target.value)}
                        className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                        data-testid="input-website"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="instagram" className="text-sm font-medium">Instagram</Label>
                      <Input 
                        id="instagram" 
                        placeholder="@yourbrand"
                        value={instagramUrl}
                        onChange={(e) => setInstagramUrl(e.target.value)}
                        className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                        data-testid="input-instagram"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="facebook" className="text-sm font-medium">Facebook Page</Label>
                      <Input 
                        id="facebook" 
                        placeholder="facebook.com/yourbrand"
                        value={facebookUrl}
                        onChange={(e) => setFacebookUrl(e.target.value)}
                        className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                        data-testid="input-facebook"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="whatsapp" className="text-sm font-medium">WhatsApp Business</Label>
                      <Input 
                        id="whatsapp" 
                        placeholder="+91 98765 43210"
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                        data-testid="input-whatsapp"
                      />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end pt-2 pb-6">
                  <Button onClick={nextStep} size="lg" className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/25" data-testid="button-next-step1">
                    Next: Products <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
                      <ShoppingBag className="w-4 h-4 text-orange-400" />
                    </div>
                    <CardTitle className="text-xl">Products & Positioning</CardTitle>
                  </div>
                  <CardDescription className="text-base">What are your key products and offers right now?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="products" className="text-sm font-medium">Top Products / Services</Label>
                    <Textarea 
                      placeholder="e.g. 1. Vitamin C Serum, 2. Night Cream, 3. Glow Kit"
                      value={products}
                      onChange={(e) => setProducts(e.target.value)}
                      className="min-h-[100px] bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 resize-none"
                      data-testid="textarea-products"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="offers" className="text-sm font-medium">Active Offers</Label>
                    <Input 
                      id="offers" 
                      placeholder="e.g. Buy 2 Get 1 Free, Flat 20% Off First Order"
                      value={offers}
                      onChange={(e) => setOffers(e.target.value)}
                      className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                      data-testid="input-offers"
                    />
                  </div>
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Price Positioning</Label>
                    <ToggleGroup 
                      type="single" 
                      value={pricePosition} 
                      onValueChange={(v) => v && setPricePosition(v)}
                      className="w-full grid grid-cols-3 gap-2"
                    >
                      {[
                        { value: "budget", label: "Budget", desc: "Value-focused" },
                        { value: "mid", label: "Mid-Range", desc: "Balanced" },
                        { value: "premium", label: "Premium", desc: "High-end" }
                      ].map(p => (
                        <ToggleGroupItem 
                          key={p.value} 
                          value={p.value}
                          className={`flex-1 h-auto py-3 px-4 flex flex-col gap-0.5 rounded-lg border transition-all ${
                            pricePosition === p.value 
                              ? "bg-purple-500/20 border-purple-500/50 text-white" 
                              : "bg-white/5 border-white/10 hover:bg-white/10"
                          }`}
                          data-testid={`toggle-price-${p.value}`}
                        >
                          <span className="font-medium text-sm">{p.label}</span>
                          <span className="text-xs text-muted-foreground">{p.desc}</span>
                        </ToggleGroupItem>
                      ))}
                    </ToggleGroup>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="diff" className="text-sm font-medium">Key Differentiator</Label>
                    <Input 
                      id="diff" 
                      placeholder="e.g. 100% Vegan & Cruelty Free"
                      value={differentiator}
                      onChange={(e) => setDifferentiator(e.target.value)}
                      className="h-11 bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 transition-colors" 
                      data-testid="input-differentiator"
                    />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-2 pb-6">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5" data-testid="button-back-step2">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button onClick={nextStep} size="lg" className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/25" data-testid="button-next-step2">
                    Next: Audience <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                      <Users className="w-4 h-4 text-blue-400" />
                    </div>
                    <CardTitle className="text-xl">Audience & Channels</CardTitle>
                  </div>
                  <CardDescription className="text-base">Where do you talk to your customers?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="icp" className="text-sm font-medium">Ideal Customer Profile (ICP)</Label>
                    <Textarea 
                      placeholder="e.g. Women aged 22-35 in Tier 1 cities looking for safe skincare..."
                      value={icp}
                      onChange={(e) => setIcp(e.target.value)}
                      className="min-h-[100px] bg-white/5 border-white/10 focus:border-purple-500/50 focus:ring-purple-500/20 resize-none"
                      data-testid="textarea-icp"
                    />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Primary Language</Label>
                      <Select value={language} onValueChange={setLanguage}>
                        <SelectTrigger className="h-11 bg-white/5 border-white/10 focus:ring-purple-500/20" data-testid="select-language">
                          <SelectValue placeholder="Select language" />
                        </SelectTrigger>
                        <SelectContent>
                          {languageOptions.map(lang => (
                            <SelectItem key={lang.id} value={lang.label}>{lang.label} ({lang.nativeLabel})</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Code-Mixing</Label>
                      <label 
                        htmlFor="codemix"
                        className={`flex items-center gap-3 border p-3 rounded-lg h-11 cursor-pointer transition-colors ${
                          allowCodeMix ? "bg-purple-500/10 border-purple-500/30" : "bg-white/5 border-white/10"
                        }`}
                      >
                        <Checkbox 
                          id="codemix" 
                          checked={allowCodeMix}
                          onCheckedChange={(checked) => setAllowCodeMix(!!checked)}
                          className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                          data-testid="checkbox-codemix"
                        />
                        <span className="text-sm">Allow Hinglish etc.</span>
                      </label>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <Label className="text-sm font-medium">Active Channels</Label>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {channels.map(channel => {
                        const isSelected = selectedChannels.includes(channel.id);
                        return (
                          <label 
                            key={channel.id}
                            htmlFor={channel.id}
                            className={`flex items-center gap-3 border p-4 rounded-lg cursor-pointer transition-all ${
                              isSelected 
                                ? "bg-purple-500/15 border-purple-500/40 shadow-sm" 
                                : "bg-white/5 border-white/10 hover:bg-white/10"
                            }`}
                            data-testid={`channel-${channel.id}`}
                          >
                            <Checkbox 
                              id={channel.id} 
                              checked={isSelected}
                              onCheckedChange={() => toggleChannel(channel.id)}
                              className="data-[state=checked]:bg-purple-600 data-[state=checked]:border-purple-600"
                            />
                            <span className="text-sm font-medium flex-1">{channel.name}</span>
                            {isSelected && <Check className="w-4 h-4 text-purple-400" />}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-2 pb-6">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5" data-testid="button-back-step3">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button onClick={nextStep} size="lg" className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/25" data-testid="button-next-step3">
                    Next: Brand Voice <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                <CardHeader className="pb-4">
                  <div className="flex items-center gap-3 mb-1">
                    <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center">
                      <Mic2 className="w-4 h-4 text-pink-400" />
                    </div>
                    <CardTitle className="text-xl">Brand Voice</CardTitle>
                  </div>
                  <CardDescription className="text-base">How should your brand sound in all communications?</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 p-5 rounded-xl border border-purple-500/20">
                    <Label className="mb-3 block font-medium">Paste Sample Content (Optional)</Label>
                    <Textarea 
                      placeholder="Paste 3-5 existing captions or WhatsApp replies to help us learn your tone..."
                      value={sampleContent}
                      onChange={(e) => setSampleContent(e.target.value)}
                      className="bg-black/30 border-white/10 focus:border-purple-500/50 resize-none min-h-[100px]" 
                      data-testid="textarea-sample-content"
                    />
                    <p className="text-xs text-muted-foreground mt-2">This helps us understand your existing brand voice</p>
                  </div>

                  <div className="relative">
                    <Separator className="bg-white/10"/>
                    <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-background px-3 text-xs text-muted-foreground uppercase tracking-wider">
                      Or adjust manually
                    </span>
                  </div>

                  <div className="space-y-6 pt-2">
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Casual</span>
                        <span className="text-muted-foreground">Formal</span>
                      </div>
                      <Slider value={toneFormal} onValueChange={setToneFormal} max={100} step={1} className="py-2" data-testid="slider-formality" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Direct</span>
                        <span className="text-muted-foreground">Storytelling</span>
                      </div>
                      <Slider value={toneStorytelling} onValueChange={setToneStorytelling} max={100} step={1} className="py-2" data-testid="slider-storytelling" />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">No Emojis</span>
                        <span className="text-muted-foreground">Emoji Friendly</span>
                      </div>
                      <Slider value={toneEmojis} onValueChange={setToneEmojis} max={100} step={1} className="py-2" data-testid="slider-emoji" />
                    </div>
                  </div>
                </CardContent>
                <CardFooter className="flex justify-between pt-2 pb-6">
                  <Button variant="ghost" onClick={prevStep} className="hover:bg-white/5" data-testid="button-back-step4">
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                  <Button onClick={nextStep} size="lg" className="bg-purple-600 hover:bg-purple-700 text-white shadow-lg shadow-purple-500/25" data-testid="button-finish-setup">
                    Finish Setup <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </CardFooter>
              </motion.div>
            )}

            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              >
                <CardHeader className="text-center pb-4 pt-8">
                  <motion.div 
                    className="mx-auto w-20 h-20 bg-gradient-to-br from-green-400 to-emerald-600 rounded-2xl flex items-center justify-center text-white mb-5 shadow-xl shadow-green-500/30"
                    initial={{ scale: 0, rotate: -10 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  >
                    <Rocket className="w-10 h-10" />
                  </motion.div>
                  <CardTitle className="text-2xl md:text-3xl text-white" data-testid="text-setup-complete">Your Workspace is Ready!</CardTitle>
                  <CardDescription className="text-base mt-2">Choose how you'd like to get started</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-6">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Card 
                      className="border-purple-500/30 bg-purple-500/10 cursor-pointer hover:bg-purple-500/20 hover:border-purple-500/50 transition-all group" 
                      onClick={finishOnboarding}
                      data-testid="card-generate-posts"
                    >
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-500/30 group-hover:scale-105 transition-transform">
                          {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <ShoppingBag className="w-6 h-6"/>}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Generate 10 Product Posts</h4>
                          <p className="text-sm text-gray-400">Kickstart your social media with AI-generated content</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </CardContent>
                    </Card>
                  </motion.div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                  >
                    <Card 
                      className="border-green-500/30 bg-green-500/10 cursor-pointer hover:bg-green-500/20 hover:border-green-500/50 transition-all group" 
                      onClick={finishOnboarding}
                      data-testid="card-whatsapp-replies"
                    >
                      <CardContent className="p-5 flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-green-600 flex items-center justify-center text-white shadow-lg shadow-green-500/30 group-hover:scale-105 transition-transform">
                          {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin" /> : <MessageSquare className="w-6 h-6"/>}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">Create WhatsApp Reply Bank</h4>
                          <p className="text-sm text-gray-400">Automate customer queries with smart replies</p>
                        </div>
                        <ArrowRight className="w-5 h-5 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </CardContent>
                    </Card>
                  </motion.div>
                </CardContent>
                <CardFooter className="flex justify-center pt-2 pb-8">
                  <Button 
                    size="lg" 
                    variant="ghost" 
                    className="w-full max-w-xs text-muted-foreground hover:text-white hover:bg-white/5" 
                    onClick={finishOnboarding}
                    disabled={isSubmitting}
                    data-testid="button-skip-dashboard"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
                    {isSubmitting ? "Setting up..." : "Proceed to Dashboard"}
                  </Button>
                </CardFooter>
              </motion.div>
            )}
          </AnimatePresence>
        </Card>

        <p className="text-center text-xs text-muted-foreground mt-6">
          You can always update these settings later in your Brand Profile
        </p>
      </div>
    </div>
  );
}
