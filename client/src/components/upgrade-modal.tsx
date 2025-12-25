import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Sparkles, Zap, Check, X, Loader2 } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

declare global {
  interface Window {
    Razorpay: any;
  }
}

interface PricingInfo {
  amount: number;
  currency: string;
  display: string;
  keyId: string;
}

interface UpgradeModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function UpgradeModal({ open, onOpenChange }: UpgradeModalProps) {
  const [isProcessing, setIsProcessing] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  // Fetch pricing info
  const { data: pricing } = useQuery<PricingInfo>({
    queryKey: ["/api/payment/pricing"],
    enabled: open,
  });


  const features = [
    { name: "AI Credits / month", free: "30", pro: "240" },
    { name: "Brand Profiles", free: "1", pro: "5" },
    { name: "Content Library", free: "100 posts", pro: "Unlimited" },
    { name: "Competitor Intelligence", free: "View only", pro: "Full access" },
    { name: "Priority Support", free: false, pro: true },
  ];

  const createOrderMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch("/api/payment/create-order", {
        method: "POST",
        credentials: "include",
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.details || error.error || "Failed to create order");
      }
      return res.json();
    },
  });

  const verifyPaymentMutation = useMutation({
    mutationFn: async (paymentData: {
      razorpay_order_id: string;
      razorpay_payment_id: string;
      razorpay_signature: string;
    }) => {
      const res = await fetch("/api/payment/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(paymentData),
      });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || "Payment verification failed");
      }
      return res.json();
    },
    onSuccess: () => {
      setIsProcessing(false);
      // Invalidate user-related queries to refresh credits display
      queryClient.invalidateQueries({ queryKey: ["/api/credits"] });
      queryClient.invalidateQueries({ queryKey: ["/api/auth/user"] });
      toast({
        title: "Welcome to Pro! 🎉",
        description: "Your account has been upgraded. Enjoy 240 AI credits per month!",
      });
      onOpenChange(false);
    },
    onError: (error: Error) => {
      setIsProcessing(false);
      toast({
        title: "Payment verification failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleUpgrade = async () => {
    if (!window.Razorpay) {
      toast({
        title: "Payment system not loaded",
        description: "Please refresh the page and try again.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      // Create order
      const orderData = await createOrderMutation.mutateAsync();

      // Open Razorpay checkout
      const options = {
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: "LaunchPadia",
        description: "Pro Plan Subscription",
        order_id: orderData.orderId,
        prefill: {
          email: orderData.userEmail || "",
          name: orderData.userName || "",
        },
        theme: {
          color: "#7c3aed",
        },
        handler: async function (response: {
          razorpay_order_id: string;
          razorpay_payment_id: string;
          razorpay_signature: string;
        }) {
          // Verify payment on server
          await verifyPaymentMutation.mutateAsync(response);
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error: any) {
      toast({
        title: "Failed to start payment",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  const displayPrice = pricing?.display || "₹999";
  const altPrice = pricing?.currency === "INR" ? "$15/month (USD)" : "₹999/month (INR)";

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
                  {displayPrice}<span className="text-sm font-normal text-muted-foreground">/month</span>
                </div>
                <div className="text-xs text-muted-foreground">or {altPrice}</div>
              </div>
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700"
                data-testid="button-upgrade-pro"
                onClick={handleUpgrade}
                disabled={isProcessing || verifyPaymentMutation.isPending}
              >
                {isProcessing || verifyPaymentMutation.isPending ? (
                  <>
                    <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    <Zap className="h-4 w-4 mr-2" />
                    Upgrade Now
                  </>
                )}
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
