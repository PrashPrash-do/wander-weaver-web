import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

const WhatsAppChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const phoneNumber = "+918660666855";
  const message = "Hi! I'm interested in your car rental services. Could you please provide more information?";
  
  const handleWhatsAppClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <>
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-green-500 hover:bg-green-600 text-white shadow-lg hover:shadow-xl transition-all duration-300 p-0"
        >
          {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
        </Button>
      </div>

      {/* WhatsApp Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 bg-card rounded-lg shadow-xl border border-border overflow-hidden animate-in slide-in-from-bottom-2">
          {/* Header */}
          <div className="bg-green-500 text-white p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <div className="font-semibold">Sumanth Car Rentals</div>
                <div className="text-xs text-green-100">Typically replies instantly</div>
              </div>
            </div>
          </div>

          {/* Message */}
          <div className="p-4 bg-muted/50">
            <div className="bg-white rounded-lg p-3 shadow-sm">
              <div className="text-sm text-muted-foreground mb-2">Sumanth Car Rentals</div>
              <div className="text-sm">
                Hi there! 👋<br/>
                How can I help you with your car rental needs today?
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="p-4 space-y-2">
            <Button 
              onClick={handleWhatsAppClick}
              className="w-full bg-green-500 hover:bg-green-600 text-white"
            >
              Start Chat on WhatsApp
            </Button>
            <div className="text-xs text-center text-muted-foreground">
              We'll reply as soon as possible
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default WhatsAppChat;