import { Button } from "@/components/ui/Button";
import { FieldSet } from "@/components/ui/Field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { FormInput } from "../FormInput";

interface ILoginFormProps {
  onSubmit: (data: z.output<typeof loginFormSchema>) => Promise<void>
}

const loginFormSchema = z.object({
  email: z.email().min(1, 'Email is required'),
  password: z.string().min(8, 'Password must have at least 8 characters')
})
export function LoginForm({ onSubmit }: ILoginFormProps) {
  const { register, formState: { errors, isSubmitting }, handleSubmit: hookSubmit } = useForm({
    mode: 'onChange',
    resolver: zodResolver(loginFormSchema)
  });
  const handleSubmit = hookSubmit(async data => await onSubmit(data))
  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
      <FieldSet disabled={isSubmitting}>
        <FormInput {...register('email')} type="email" label="Email" error={errors.email?.message}></FormInput>
        <FormInput type="password" {...register('password')} label="Password" error={errors.password?.message}></FormInput>
      </FieldSet>
      <Button loading={isSubmitting} type="submit" className={'m-auto px-8 py-4'}>Login</Button>
    </form>
  )
}