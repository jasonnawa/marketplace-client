import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="w-full max-w-md shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-center">Login</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4 text-left">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="justify-self-left">Email</Label>
              <Input id="email" type="email" placeholder="Enter your email" required />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" placeholder="Enter your password" required />
            </div>

            {/* Submit */}
            <Button className="w-full" type="submit">Login</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
