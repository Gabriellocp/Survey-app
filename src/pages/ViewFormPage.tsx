import type { Route } from ".react-router/types/src/pages/+types/ViewFormPage";
import { makeFormService } from "@/api/factories/makeFormService";
import { toast } from "@/components/ui/Toast";
import { FormPreview } from "@/features/formBuilder/FormPreview";
import { type IFormEntity } from "@/types/form";
import { useEffect, useState } from "react";
import { href, useNavigate } from "react-router";

export default function ViewFormPage({ params }: Route.ComponentProps) {
  const [form, setForm] = useState<IFormEntity | null>(null);
  const navigate = useNavigate();
  useEffect(() => {
    if (!params.code) return;
    const execute = async () => {
      try {
        const form = await makeFormService().get({ code: params.code });
        setForm(form);
      } catch (err) {
        setForm(null);
        if (err instanceof Error) {
          toast.add({
            type: "error",
            title: err.message,
            timeout: 5000,
          });
        }
        navigate(href('/'), { replace: true });
      }
    }
    execute();
  }, [])
  const handleSubmitResponse = async (data: Record<string, any>) => {
    if (!form) return;
    try {
      await makeFormService().submit({
        fields: data,
        formCode: form.code
      });
      toast.add({
        type: 'success',
        title: 'Submission completed!',
        description: 'Your response was registered'
      });
      navigate(href('/'))
    } catch (err) {
      if (err instanceof Error) {
        toast.add({
          type: 'error',
          title: 'Error',
          description: err.message
        });
      }
    }
  }
  if (!form) return;
  return <div className="flex flex-1 w-[min(--spacing(200),40%)] m-auto">
    <FormPreview fields={form.fields} onSubmit={handleSubmitResponse} />
  </div>
}