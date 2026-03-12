import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function ForgotPasswordPage() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
      <div className="text-center mb-8">
        <Link href="/dashboard" className="text-2xl font-semibold text-slate-900">
          PartnersBill
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-slate-900">
          Reset your password
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Enter your email and we&apos;ll send you a reset link
        </p>
      </div>
      <form className="space-y-4">
        <Input label="Email" type="email" placeholder="you@company.com" />
        <Button type="submit" className="w-full" size="lg">
          Send reset link
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        <Link href="/sign-in" className="text-sky-600 hover:text-sky-700 font-medium">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
