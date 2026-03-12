"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { ChevronRight, ChevronLeft } from "lucide-react";

const STEPS = [
  { id: 1, title: "LLC name", label: "Legal name" },
  { id: 2, title: "State of formation", label: "State" },
  { id: 3, title: "Tax information", label: "EIN" },
  { id: 4, title: "Confirm", label: "Review" },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    state: "",
    ein: "",
  });

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };
  const handlePrev = () => {
    if (step > 1) setStep(step - 1);
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-8 border-b border-slate-100">
        <Link href="/dashboard" className="text-xl font-semibold text-slate-900">
          PartnersBill
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-slate-900">
          Set up your LLC
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Add your first business entity to get started
        </p>
        <div className="flex gap-2 mt-6">
          {STEPS.map((s) => (
            <div
              key={s.id}
              className={`h-1 flex-1 rounded-full ${
                s.id <= step ? "bg-sky-600" : "bg-slate-200"
              }`}
            />
          ))}
        </div>
      </div>
      <div className="p-8">
        {step === 1 && (
          <div className="space-y-4">
            <Input
              label="Legal name of your LLC"
              placeholder="e.g. Smith Consulting LLC"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
          </div>
        )}
        {step === 2 && (
          <div className="space-y-4">
            <Input
              label="State of formation"
              placeholder="e.g. Delaware"
              value={formData.state}
              onChange={(e) =>
                setFormData({ ...formData, state: e.target.value })
              }
            />
          </div>
        )}
        {step === 3 && (
          <div className="space-y-4">
            <Input
              label="EIN (optional)"
              placeholder="12-3456789"
              value={formData.ein}
              onChange={(e) =>
                setFormData({ ...formData, ein: e.target.value })
              }
            />
          </div>
        )}
        {step === 4 && (
          <div className="rounded-lg bg-slate-50 p-4 space-y-2">
            <p className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">Name:</span>{" "}
              {formData.name || "—"}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">State:</span>{" "}
              {formData.state || "—"}
            </p>
            <p className="text-sm text-slate-600">
              <span className="font-medium text-slate-900">EIN:</span>{" "}
              {formData.ein || "—"}
            </p>
          </div>
        )}
        <div className="flex justify-between mt-8">
          <Button
            variant="secondary"
            onClick={handlePrev}
            disabled={step === 1}
            className="gap-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>
          {step < 4 ? (
            <Button onClick={handleNext} className="gap-1">
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Link href="/dashboard">
              <Button>Complete setup</Button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
