import { AnimatedBackground } from "@/components/app/AnimatedBackground";
import { LoginForm } from "@/components/app/auth/LoginForm";
import { RegisterForm } from "@/components/app/auth/RegisterForm";
import { CodeForm } from "@/components/app/formBuilder/CodeForm";
import { Button } from "@/components/ui/Button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/Collapsible";
import { Separator } from "@/components/ui/Separator";
import { toast } from "@/components/ui/Toast";
import { useAuth } from "@/hooks/useAuth";
import { ArrowLeft, UserPlus } from "lucide-react";
import { useState } from "react";

export default function UnauthenticatedHomePage() {
  const [isRegister, setIsRegister] = useState(false);
  const handleChangeMode = () => {
    setIsRegister((prev) => !prev);
  }
  const { register, login } = useAuth();

  return (
    <div>
      <AnimatedBackground />
      <div className="flex flex-col gap-8 mt-40 flex-1 items-center">
        <span className="text-2xl font-medium tracking-tight ">What do you want to do today?</span>
        <div className="min-w-100 flex flex-col gap-2">

          {
            isRegister
              ? (
                <Card>
                  <CardHeader className="text-center">
                    <CardTitle className="relative mb-4">
                      <Button
                        onClick={handleChangeMode}
                        className={'absolute inset-0'}
                        size={'icon-sm'}
                      >
                        <ArrowLeft />
                      </Button>
                      Register
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <RegisterForm onSubmit={async (data) => {
                      await register(data);
                      toast.add({
                        title: 'Success',
                        description: 'Account created. You\'re now logged in!',
                        type: 'success',
                        timeout: 2000
                      });
                    }} />
                  </CardContent>
                </Card>
              )
              : (
                <Card>
                  <CardHeader className="text-center">
                    <CardTitle className="mb-4">Login</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-col gap-4">
                    <LoginForm onSubmit={async (data) => {
                      await login(data);
                      toast.add({
                        title: 'Logged in', type: 'success', timeout: 2000
                      });
                    }} />
                    <div className="mt-4 flex items-center flex-row gap-2 justify-center px-4">
                      <Separator className={'flex-1'}></Separator>
                      <span className="font-medium text-xs">OR</span>
                      <Separator className={'flex-1'}></Separator>
                    </div>
                    <Button className={'mx-auto flex'} variant={'link'} onClick={handleChangeMode}>
                      <UserPlus />
                      Create account
                    </Button>
                  </CardContent>
                </Card>
              )
          }
          <Collapsible >
            <Card>
              <CollapsibleTrigger nativeButton={false} render={(props) => {
                return (<CardHeader {...props}>
                  <CardTitle>Enter a code</CardTitle>
                  <CardDescription>Need to answer a public form? Just enter its code</CardDescription>
                </CardHeader>)
              }}></CollapsibleTrigger>
              <CollapsibleContent className={'px-4'}>
                <CodeForm />
              </CollapsibleContent>
            </Card>
          </Collapsible>
        </div>
      </div>
    </div >
  )
}