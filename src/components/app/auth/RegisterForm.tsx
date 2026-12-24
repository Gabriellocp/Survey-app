import { Button } from "@/components/ui/Button";
import { FieldSet } from "@/components/ui/Field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { FormInput } from "../FormInput";

interface IRegisterFormProps {
  onSubmit: (data: z.output<typeof registerFormSchema>) => Promise<void>
}

const registerFormSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.email().min(1, 'Email is required'),
  password: z.string().min(8, 'Password must have at least 8 characters'),
  passwordConfirmation: z.string().min(1, 'Confirm your password')
}).superRefine((data, ctx) => {
  if (data.password !== data.passwordConfirmation) {
    ctx.addIssue({
      code: "custom",
      message: 'Passwords must match',
      path: ['passwordConfirmation']
    })
  }
})
export function RegisterForm({ onSubmit }: IRegisterFormProps) {
  const { register, formState: { errors, isSubmitting }, handleSubmit: hookSubmit } = useForm({
    mode: 'onChange',
    resolver: zodResolver(registerFormSchema)
  });
  const handleSubmit = hookSubmit(async data => await onSubmit(data))
  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
      <FieldSet disabled={isSubmitting}>
        <FormInput {...register('name')} label="Name" error={errors.name?.message}></FormInput>
        <FormInput {...register('email')} type="email" label="Email" error={errors.email?.message}></FormInput>
        <FormInput type="password" {...register('password')} label="Password" error={errors.password?.message}></FormInput>
        <FormInput type="password" {...register('passwordConfirmation')} label="Password confirmation" error={errors.passwordConfirmation?.message}></FormInput>
      </FieldSet>
      <Button loading={isSubmitting} type="submit" className={'m-auto px-8 py-4'}>Create account</Button>
    </form>
  )
}