import { Badge } from "@/components/ui/Badge";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/HoverCard";
import type { FieldError } from "react-hook-form";

interface IFormFieldErrorProps {
  error?: Record<any, any>
}

export function FormFieldError({ error }: IFormFieldErrorProps) {
  const errors = Object.entries(error ?? {});

  return (
    errors.length > 0 && <HoverCard>
      <HoverCardTrigger onClick={(e) => e.stopPropagation()} className={'px-4'}>
        <Badge variant={'destructive'}>Error</Badge>
      </HoverCardTrigger>
      <HoverCardContent onClick={(e) => e.stopPropagation()}>
        <ul>
          {errors.map(([_, item], index) => {
            return <li key={index} className='font-sm text-red-600'>{(item as FieldError)?.message}</li>
          })}
        </ul>
      </HoverCardContent>
    </HoverCard>
  )
}