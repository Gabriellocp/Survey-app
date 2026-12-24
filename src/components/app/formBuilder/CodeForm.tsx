import { Button } from "@/components/ui/Button";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendHorizontal } from "lucide-react";
import { useForm } from "react-hook-form";
import { href, useNavigate } from "react-router";
import z from "zod";
import { FormInput } from "../FormInput";

const codeFormSchema = z.object({
  code: z.string().min(6, 'Code must have at least 6 characters')
})

export function CodeForm() {
  const navigate = useNavigate();
  const { register, formState: { errors, isSubmitting }, setError, handleSubmit } = useForm({
    mode: 'onChange',
    resolver: zodResolver(codeFormSchema)
  });
  const onSubmit = handleSubmit(async (data) => {
    try {
      navigate(href('/form/:code', { code: data.code }));
    } catch (err) {
      setError('code', { message: (err as Error)?.message ?? 'An error has occurred, try again.' });
    }
  })
  return (
    <form className="flex items-start gap-2 flex-row" onSubmit={onSubmit}>
      <FormInput {...register('code')} label="Form code" error={errors.code?.message} disabled={isSubmitting} />
      <Button type="submit" variant={'outline'} className={'mt-4 shrink-0'} loading={isSubmitting}>
        <SendHorizontal className="size-4" />
      </Button>
    </form>
  )
}