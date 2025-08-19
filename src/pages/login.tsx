import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { loginSchema } from "@/schemas/auth-schema"
import { useLogin } from "@/api/hooks/auth-queries"
import { Link, useLocation } from "react-router-dom"

type LoginFormData = z.infer<typeof loginSchema>

export default function Login() {
  const location = useLocation()
  const { mutate: login, isPending } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })


  const onSubmit = (data: LoginFormData) => {
    login(data)
  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 text-left">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" {...register("email")} />
              {errors.email && <p className="text-sm text-red-500">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" {...register("password")} />
              {errors.password && <p className="text-sm text-red-500">{errors.password.message}</p>}
            </div>

            <Button
              className="w-full"
              type="submit"
              disabled={isPending}
            >{isPending ? 'Logging in...' : 'Login'}</Button>
          </form>
          <p className="mt-4 text-sm text-center">
            Don't have an account? <Link to="/register" state={location.state}>
             <span className="underline text-blue-600">Register instead</span>

            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
