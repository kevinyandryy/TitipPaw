"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { format } from "date-fns";
import { DateRange } from "react-day-picker";
import { CalendarIcon, CheckCircle2, PawPrint, FileText, Calendar as CalendarIconSVG, User } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { toast } from "@/hooks/use-toast";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  serviceTitle: string;
}

export function BookingModal({ isOpen, onClose, serviceTitle }: BookingModalProps) {
  const [step, setStep] = useState(1);
  const [date, setDate] = useState<DateRange | undefined>();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Form states
  const [petName, setPetName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setDate(undefined);
      setPetName("");
      setOwnerName("");
      setNotes("");
    }
  }, [isOpen]);

  const handleNextStep = () => {
    if (contentRef.current) {
      gsap.to(contentRef.current, {
        x: -20,
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
          setStep((s) => s + 1);
          gsap.fromTo(
            contentRef.current,
            { x: 20, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.3 }
          );
        },
      });
    } else {
      setStep((s) => s + 1);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          owner_name: ownerName,
          pet_name: petName,
          service_title: serviceTitle,
          start_date: date?.from ? format(date.from, "yyyy-MM-dd") : null,
          end_date: date?.to ? format(date.to, "yyyy-MM-dd") : null,
          notes: notes,
        }),
      });

      const json = await response.json();

      if (!response.ok) {
        throw new Error(json?.error || 'Gagal mengirim booking.');
      }

      toast({
        title: "Booking berhasil",
        description: `Pesanan ${serviceTitle} untuk ${petName} berhasil dikirim.`,
      });
      handleNextStep(); // Move to success step
    } catch (error) {
      console.error("Booking error:", error);
      toast({
        title: "Gagal mengirim booking",
        description:
          error instanceof Error
            ? error.message
            : "Terjadi kesalahan saat mengirim data. Silakan coba lagi.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[500px] border-orange/20 overflow-hidden bg-background">
        <DialogHeader>
          <DialogTitle className="text-2xl font-black">
            <span className="text-orange">Pesan</span> <span className="text-blue">{serviceTitle}</span>
          </DialogTitle>
          <DialogDescription>
            {step < 4 ? `Langkah ${step} dari 3` : "Pesanan Selesai"}
          </DialogDescription>
        </DialogHeader>

        <div className="relative min-h-[300px] py-4" ref={contentRef}>
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="owner-name" className="flex items-center gap-2">
                  <User className="w-4 h-4 text-orange" /> Nama Anda
                </Label>
                <Input 
                  id="owner-name" 
                  placeholder="Budi Santoso" 
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="pet-name" className="flex items-center gap-2">
                  <PawPrint className="w-4 h-4 text-orange" /> Nama Anabul Anda
                </Label>
                <Input 
                  id="pet-name" 
                  placeholder="Molly" 
                  value={petName}
                  onChange={(e) => setPetName(e.target.value)}
                />
              </div>
                <Button 
                onClick={handleNextStep} 
                className="w-full bg-orange hover:bg-orange/90 text-white font-bold"
                disabled={!ownerName || !petName}
              >
                Langkah Selanjutnya
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-2 flex flex-col">
                <Label className="flex items-center gap-2 mb-2">
                  <CalendarIconSVG className="w-4 h-4 text-blue" /> Pilih Tanggal
                </Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      variant={"outline"}
                      className={cn(
                        "w-full justify-start text-left font-normal border-orange/30",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {date?.from ? (
                        date.to ? (
                          <>
                            {format(date.from, "PPP")} - {format(date.to, "PPP")}
                          </>
                        ) : (
                          format(date.from, "PPP")
                        )
                      ) : (
                        <span>Pilih rentang tanggal</span>
                      )}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 border-orange/20" align="start">
                    <Calendar
                      mode="range"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      numberOfMonths={2}
                      className="text-orange"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="notes" className="flex items-center gap-2">
                  <FileText className="w-4 h-4 text-blue" /> Catatan Khusus
                </Label>
                <Textarea 
                  id="notes" 
                  placeholder="Alergi, rutinitas, atau permintaan khusus..." 
                  className="min-h-[100px]"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(1)} className="w-1/3">
                  Kembali
                </Button>
                <Button 
                  onClick={handleNextStep} 
                  className="w-2/3 bg-blue hover:bg-blue/90 text-white font-bold"
                  disabled={!date}
                >
                  Tinjau Detail
                </Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="bg-muted/30 p-4 rounded-xl border border-orange/10 space-y-3">
                <h4 className="font-bold text-foreground border-b pb-2">Ringkasan Pesanan</h4>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <span className="text-muted-foreground">Layanan:</span>
                  <span className="font-semibold text-right">{serviceTitle}</span>
                  
                  <span className="text-muted-foreground">Pemilik:</span>
                  <span className="font-semibold text-right">{ownerName}</span>
                  
                  <span className="text-muted-foreground">Anabul:</span>
                  <span className="font-semibold text-right">{petName}</span>
                  
                  <span className="text-muted-foreground">Tangal:</span>
                  <span className="font-semibold text-right">
                    {date?.from ? (
                      date.to ? (
                        `${format(date.from, "PPP")} - ${format(date.to, "PPP")}`
                      ) : (
                        format(date.from, "PPP")
                      )
                    ) : (
                      ""
                    )}
                  </span>
                </div>
                {notes && (
                  <div className="pt-2 border-t mt-2">
                    <span className="text-xs text-muted-foreground block mb-1">Catatan:</span>
                    <p className="text-sm italic">{notes}</p>
                  </div>
                )}
              </div>

              <div className="flex gap-3">
                <Button variant="outline" onClick={() => setStep(2)} className="w-1/3" disabled={isSubmitting}>
                  Kembali
                </Button>
                <Button 
                  onClick={handleSubmit} 
                  className="w-2/3 bg-orange hover:bg-orange/90 text-white font-bold"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? "Memproses..." : "Konfirmasi Pesanan"}
                </Button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="flex flex-col items-center justify-center text-center space-y-4 py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-2">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black text-foreground">Pesanan Terkonfirmasi!</h3>
              <p className="text-muted-foreground">
                Terima kasih, {ownerName}. Kami tidak sabar bertemu {petName} untuk {serviceTitle}!
              </p>
              <Button onClick={onClose} className="mt-4 w-full bg-blue hover:bg-blue/90 font-bold text-white">
                Selesai
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
