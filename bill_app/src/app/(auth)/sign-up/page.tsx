import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SignUpPage() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
      <div className="text-center mb-8">
        <Link href="/dashboard" className="text-2xl font-semibold text-slate-900">
          PartnersBill
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-slate-900">
          Create your account
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Start managing your LLC in minutes
        </p>
      </div>
      <form className="space-y-4">
        <Input label="Full name" type="text" placeholder="John Smith" />
        <Input label="Email" type="email" placeholder="you@company.com" />
        <Input label="Password" type="password" placeholder="••••••••" />
        <p className="text-xs text-slate-500">
          By signing up, you agree to our Terms of Service and Privacy Policy.
        </p>
        <Button type="submit" className="w-full" size="lg">
          Create account
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Already have an account?{" "}
        <Link href="/sign-in" className="text-sky-600 hover:text-sky-700 font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}
