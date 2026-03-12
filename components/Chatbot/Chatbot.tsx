"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  doctors,
  specialties,
  getDoctorsBySpecialty,
  getSlotsByDoctorId,
  getSpecialtyById,
  type Doctor,
  type Slot,
} from "@/lib/mockData";

type Step = "welcome" | "specialty" | "doctors" | "doctor_selected" | "slot_selected" | "confirmed";

type Message = {
  role: "user" | "bot";
  text: string;
  doctorCards?: Doctor[];
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<Step>("welcome");
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "bot",
      text: "Hi! I can help you find a doctor and book an appointment. Choose a specialty below or type what you need.",
    },
  ]);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<Slot | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const addBotMessage = (text: string, doctorCards?: Doctor[]) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { role: "bot", text, doctorCards }]);
    }, 600);
  };

  const addUserMessage = (text: string) => {
    setMessages((prev) => [...prev, { role: "user", text }]);
  };

  const handleSpecialty = (slug: string) => {
    const spec = specialties.find((s) => s.slug === slug);
    if (!spec) return;
    addUserMessage(`I need a ${spec.label.toLowerCase()}`);
    setSelectedSpecialty(slug);
    const list = getDoctorsBySpecialty(slug);
    setStep("doctors");
    setTimeout(() => {
      addBotMessage(
        `I found ${list.length} ${spec.label.toLowerCase()}${list.length > 1 ? "s" : ""} for you. Pick the one you prefer:`,
        list
      );
    }, 100);
  };

  const handleDoctorSelect = (doctor: Doctor) => {
    addUserMessage(`I want ${doctor.name}`);
    setSelectedDoctor(doctor);
    const slots = getSlotsByDoctorId(doctor.id);
    if (slots.length > 0) {
      setSelectedSlot(slots[0]);
      setStep("doctor_selected");
      const spec = getSpecialtyById(doctor.specialtyId);
      setTimeout(() => {
        addBotMessage(
          `${doctor.name} (${spec?.label}) is available. Next slot: ${slots[0].label}. Price: GH\u20B5${doctor.priceMin}-GH\u20B5${doctor.priceMax}. Say "Book it" to confirm or "Other times" for more slots.`
        );
      }, 100);
    }
  };

  const handleBookIt = () => {
    addUserMessage("Book it!");
    setStep("confirmed");
    setTimeout(() => {
      addBotMessage(
        `Your appointment is confirmed! ${selectedDoctor?.name} -- ${selectedSlot?.label}. You can view full details on the confirmation page.`
      );
    }, 100);
  };

  const handleReset = () => {
    setStep("welcome");
    setSelectedSpecialty(null);
    setSelectedDoctor(null);
    setSelectedSlot(null);
    setMessages([
      {
        role: "bot",
        text: "Hi! I can help you find a doctor and book an appointment. Choose a specialty below or type what you need.",
      },
    ]);
  };

  const handleUserInput = (text: string) => {
    const lower = text.trim().toLowerCase();
    addUserMessage(text);

    // Check for specialty keywords at any step before confirmed
    if (step === "welcome" || step === "specialty") {
      for (const spec of specialties) {
        const keywords = [spec.slug, spec.label.toLowerCase()];
        if (spec.slug === "ophthalmologist") keywords.push("eye", "vision", "ophtalmologist");
        if (spec.slug === "dentist") keywords.push("teeth", "tooth", "dental", "oral");
        if (spec.slug === "dermatologist") keywords.push("skin", "acne", "derma");
        if (spec.slug === "general-practitioner") keywords.push("gp", "general", "check-up", "checkup");

        if (keywords.some((kw) => lower.includes(kw))) {
          setSelectedSpecialty(spec.slug);
          const list = getDoctorsBySpecialty(spec.slug);
          setStep("doctors");
          setTimeout(() => {
            addBotMessage(
              `I found ${list.length} ${spec.label.toLowerCase()}${list.length > 1 ? "s" : ""} for you. Pick the one you prefer:`,
              list
            );
          }, 100);
          return;
        }
      }
    }

    // Check for doctor name matching
    if (step === "doctors") {
      const matchedDoctor = doctors.find((d) => {
        const nameParts = d.name.toLowerCase().replace("dr. ", "").split(/\s+/);
        return nameParts.some((part) => lower.includes(part));
      });
      if (matchedDoctor) {
        handleDoctorSelect(matchedDoctor);
        return;
      }
    }

    // Check for booking confirmation
    if (step === "doctor_selected") {
      if (lower.includes("book") || lower.includes("confirm") || lower.includes("yes")) {
        handleBookIt();
        return;
      }
      if (lower.includes("other") || lower.includes("more") || lower.includes("time")) {
        if (selectedDoctor) {
          const slots = getSlotsByDoctorId(selectedDoctor.id);
          const slotList = slots.map((s) => s.label).join(", ");
          setTimeout(() => {
            addBotMessage(`Available slots for ${selectedDoctor.name}: ${slotList}. Say "Book it" to confirm the first available slot.`);
          }, 100);
          return;
        }
      }
    }

    // Check for start over
    if (lower.includes("start over") || lower.includes("reset") || lower.includes("restart")) {
      handleReset();
      return;
    }

    setTimeout(() => {
      addBotMessage(
        "I'm not sure I understood. Try choosing a specialty below, or type something like \"I need a dentist\" or \"book an eye doctor\"."
      );
    }, 100);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-openmed-primary text-white shadow-xl hover:bg-openmed-primary-hover transition-all hover:scale-105"
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        )}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 flex h-[520px] w-full max-w-md flex-col rounded-2xl border border-openmed-muted-border bg-white shadow-2xl animate-scale-in">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-openmed-muted-border px-5 py-4 bg-openmed-primary rounded-t-2xl">
            <div>
              <h2 className="font-bold text-white text-lg">OpenMed Assistant</h2>
              <p className="text-xs text-white/80">Find and book appointments instantly</p>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-white/80 hover:text-white hover:bg-white/10 transition-colors"
            >
              Start over
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
            {messages.map((m, i) => (
              <div key={i}>
                <div className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                  {m.role === "bot" && (
                    <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-openmed-primary/10 text-openmed-primary mr-2">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                      </svg>
                    </div>
                  )}
                  <span
                    className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-openmed-primary text-white rounded-br-md"
                        : "bg-openmed-muted text-openmed-secondary rounded-bl-md"
                    }`}
                  >
                    {m.text}
                  </span>
                </div>

                {/* Doctor mini-cards in chat */}
                {m.doctorCards && m.doctorCards.length > 0 && (
                  <div className="mt-2 ml-10 space-y-2">
                    {m.doctorCards.map((doc) => {
                      const spec = getSpecialtyById(doc.specialtyId);
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => handleDoctorSelect(doc)}
                          className="w-full text-left rounded-xl border border-openmed-muted-border bg-white p-3 hover:border-openmed-primary/30 hover:shadow-sm transition-all"
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                              style={{ backgroundColor: doc.avatarColor }}
                            >
                              {doc.name.replace("Dr. ", "").split(" ").map(n => n[0]).join("")}
                            </div>
                            <div className="min-w-0">
                              <div className="text-sm font-semibold text-openmed-secondary truncate">{doc.name}</div>
                              <div className="text-xs text-openmed-text-muted">{spec?.label} &middot; GH&#8373;{doc.priceMin}-GH&#8373;{doc.priceMax}</div>
                              <div className="flex items-center gap-1 mt-0.5">
                                <svg className="h-3 w-3 text-amber-400" viewBox="0 0 20 20" fill="currentColor">
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span className="text-xs font-medium text-openmed-secondary">{doc.rating}</span>
                                <span className="text-xs text-openmed-text-muted">({doc.reviewCount})</span>
                              </div>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}

            {/* Typing indicator */}
            {isTyping && (
              <div className="flex justify-start">
                <div className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-openmed-primary/10 text-openmed-primary mr-2">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456z" />
                  </svg>
                </div>
                <div className="flex items-center gap-1 rounded-2xl bg-openmed-muted px-4 py-3 rounded-bl-md">
                  <div className="h-2 w-2 rounded-full bg-openmed-text-muted typing-dot" />
                  <div className="h-2 w-2 rounded-full bg-openmed-text-muted typing-dot" />
                  <div className="h-2 w-2 rounded-full bg-openmed-text-muted typing-dot" />
                </div>
              </div>
            )}

            {/* Quick reply buttons */}
            {step === "welcome" && !isTyping && (
              <div className="flex flex-wrap gap-2 pt-1">
                {specialties.map((spec) => (
                  <button
                    key={spec.id}
                    type="button"
                    onClick={() => handleSpecialty(spec.slug)}
                    className="rounded-full border border-openmed-muted-border bg-white px-4 py-2 text-xs font-medium text-openmed-secondary hover:border-openmed-primary hover:text-openmed-primary transition-colors"
                  >
                    {spec.label}
                  </button>
                ))}
              </div>
            )}

            {step === "doctor_selected" && !isTyping && (
              <div className="flex flex-wrap gap-2 pt-1 ml-10">
                <button
                  type="button"
                  onClick={handleBookIt}
                  className="rounded-full bg-openmed-primary px-4 py-2 text-xs font-semibold text-white hover:bg-openmed-primary-hover transition-colors"
                >
                  Book it
                </button>
                <button
                  type="button"
                  onClick={() => handleUserInput("Other times")}
                  className="rounded-full border border-openmed-muted-border bg-white px-4 py-2 text-xs font-medium text-openmed-secondary hover:border-openmed-primary transition-colors"
                >
                  Other times
                </button>
              </div>
            )}

            {step === "confirmed" && !isTyping && (
              <div className="pt-2 ml-10">
                <Link
                  href={`/confirmation${selectedDoctor && selectedSlot ? `?doctorId=${selectedDoctor.id}&slotId=${selectedSlot.id}` : ""}`}
                  className="inline-flex items-center gap-1 text-sm font-semibold text-openmed-primary hover:underline"
                >
                  View confirmation page
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form
            className="border-t border-openmed-muted-border p-4"
            onSubmit={(e) => {
              e.preventDefault();
              if (inputValue.trim()) {
                handleUserInput(inputValue);
                setInputValue("");
              }
            }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 rounded-xl border border-openmed-muted-border px-4 py-3 text-sm focus:border-openmed-primary focus:outline-none focus:ring-2 focus:ring-openmed-primary/20"
              />
              <button
                type="submit"
                className="rounded-xl bg-openmed-primary px-5 py-3 text-sm font-semibold text-white hover:bg-openmed-primary-hover transition-colors"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                </svg>
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
