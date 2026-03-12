import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";

export default function SignInPage() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-8">
      <div className="text-center mb-8">
        <Link href="/dashboard" className="text-2xl font-semibold text-slate-900">
          PartnersBill
        </Link>
        <h1 className="mt-6 text-xl font-semibold text-slate-900">
          Welcome back
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Sign in to manage your LLC finances
        </p>
      </div>
      <form className="space-y-4">
        <Input label="Email" type="email" placeholder="you@company.com" />
        <Input label="Password" type="password" placeholder="••••••••" />
        <div className="flex items-center justify-between text-sm">
          <label className="flex items-center gap-2">
            <input type="checkbox" className="rounded border-slate-300" />
            <span className="text-slate-600">Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-sky-600 hover:text-sky-700 font-medium"
          >
            Forgot password?
          </Link>
        </div>
        <Button type="submit" className="w-full" size="lg">
          Sign in
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-slate-500">
        Don&apos;t have an account?{" "}
        <Link href="/sign-up" className="text-sky-600 hover:text-sky-700 font-medium">
          Sign up
        </Link>
      </p>
    </div>
  );
}
