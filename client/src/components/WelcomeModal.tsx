import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Lightbulb, Calendar, MessageSquare, ArrowRight } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface WelcomeModalProps {
  open: boolean;
  onClose: () => void;
  brandName?: string;
}

export function WelcomeModal({ open, onClose, brandName }: WelcomeModalProps) {
  const queryClient = useQueryClient();
  
  const markSeenMutation = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/user-progress/welcome-seen");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/user-progress"] });
    }
  });

  const handleGetStarted = () => {
    markSeenMutation.mutate();
    onClose();
  };

  const features = [
    {
      icon: Sparkles,
      title: "Generate Content",
      description: "Create posts, replies & announcements in your brand voice",
      color: "text-purple-400"
    },
    {
      icon: Lightbulb,
      title: "Get Inspired",
      description: "Browse trending posts from top D2C brands",
      color: "text-yellow-400"
    },
    {
      icon: Calendar,
      title: "Plan & Schedule",
      description: "Organize your content calendar for consistency",
      color: "text-blue-400"
    },
    {
      icon: MessageSquare,
      title: "Manage Leads",
      description: "Track customer inquiries and respond faster",
      color: "text-green-400"
    }
  ];

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && handleGetStarted()}>
      <DialogContent className="sm:max-w-lg bg-gradient-to-br from-gray-900 to-black border-white/10" data-testid="modal-welcome">
        <DialogHeader className="text-center pb-2">
          <div className="mx-auto mb-4 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <DialogTitle className="text-2xl font-bold text-white" data-testid="text-welcome-title">
            Welcome to LaunchPadia{brandName ? `, ${brandName}` : ""}!
          </DialogTitle>
          <DialogDescription className="text-gray-400 mt-2">
            Your AI-powered growth workspace is ready. Here's what you can do:
          </DialogDescription>
        </DialogHeader>
        
        <div className="grid gap-3 py-4">
          {features.map((feature, idx) => (
            <div 
              key={idx}
              className="flex items-start gap-3 p-3 rounded-lg bg-white/5 border border-white/5"
              data-testid={`feature-${idx}`}
            >
              <div className={`mt-0.5 ${feature.color}`}>
                <feature.icon className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-medium text-white text-sm">{feature.title}</h4>
                <p className="text-xs text-gray-400">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2">
          <Button 
            onClick={handleGetStarted}
            className="w-full bg-white text-black hover:bg-gray-200 font-medium"
            data-testid="button-get-started"
          >
            Get Started <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
