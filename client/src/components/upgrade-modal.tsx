import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Check, X } from "lucide-react";

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpgradeModal({ open, onOpenChange }: UpgradeModalProps) {
  const features = [
    { name: "AI Credits / month", free: "30", pro: "90" },
    { name: "Brand Profiles", free: "1", pro: "5" },
    { name: "Content Library", free: "100 posts", pro: "Unlimited" },
    { name: "Competitor Intelligence", free: "View only", pro: "Full access" },
    { name: "Priority Support", free: false, pro: true },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]" data-testid="upgrade-modal">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl">
            <Sparkles className="h-5 w-5 text-yellow-500" />
            Upgrade to Pro
          </DialogTitle>
          <DialogDescription>
            You've used all your AI credits for this month. Upgrade to Pro for more credits and premium features.
          </DialogDescription>
        </DialogHeader>

        <div className="mt-4 space-y-4">
          <div className="grid grid-cols-3 gap-4 text-sm font-medium text-muted-foreground border-b pb-2">
            <div>Feature</div>
            <div className="text-center">Free</div>
            <div className="text-center text-primary">Pro</div>
          </div>

          {features.map((feature) => (
            <div key={feature.name} className="grid grid-cols-3 gap-4 text-sm py-2">
              <div className="font-medium">{feature.name}</div>
              <div className="text-center">
                {typeof feature.free === "boolean" ? (
                  feature.free ? (
                    <Check className="h-4 w-4 text-green-500 mx-auto" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground mx-auto" />
                  )
                ) : (
                  feature.free
                )}
              </div>
              <div className="text-center text-primary font-medium">
                {typeof feature.pro === "boolean" ? (
                  feature.pro ? (
                    <Check className="h-4 w-4 text-green-500 mx-auto" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground mx-auto" />
                  )
                ) : (
                  feature.pro
                )}
              </div>
            </div>
          ))}

          <div className="bg-gradient-to-br from-purple-500/10 to-indigo-500/10 rounded-lg p-4 mt-6">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-lg font-bold">Pro Plan</div>
                <div className="text-2xl font-bold text-primary">
                  ₹999<span className="text-sm font-normal text-muted-foreground">/month</span>
                </div>
                <div className="text-xs text-muted-foreground">or $9.99/month (USD)</div>
              </div>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                data-testid="button-upgrade-pro"
              >
                <Zap className="h-4 w-4 mr-2" />
                Upgrade Now
              </Button>
            </div>
          </div>

          <p className="text-xs text-center text-muted-foreground">
            Cancel anytime. Credits reset on the 1st of each month.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
