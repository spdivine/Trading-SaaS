import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import { Mail } from "lucide-react"

export default function CheckEmailPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 p-6">
      <div className="w-full max-w-md">
        <Card className="border-slate-800 bg-slate-900/50 backdrop-blur">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <div className="rounded-full bg-emerald-950/50 p-3">
                <Mail className="h-8 w-8 text-emerald-400" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold text-slate-50">Check Your Email</CardTitle>
            <CardDescription className="text-slate-400">We&apos;ve sent you a confirmation link</CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <p className="text-sm text-slate-300 leading-relaxed">
              Please check your email and click the confirmation link to activate your account. After confirming,
              you&apos;ll be able to sign in.
            </p>
            <Link
              href="/auth/login"
              className="inline-block text-sm text-emerald-400 hover:text-emerald-300 underline underline-offset-4"
            >
              Return to sign in
            </Link>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
