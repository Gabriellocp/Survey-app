import { makeFormService } from "@/api/factories/makeFormService";
import { toast } from "@/components/ui/Toast";
import type { ICreateFormInput, IFormField } from "@/types/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useEffect, useState } from "react";
import { useFieldArray, useForm } from "react-hook-form";
import { href, useBlocker, useNavigate, type BlockerFunction } from "react-router";
import type z from "zod";
import { formBuilderSchema } from "../definitions";
import type { FormBuilderSchemaType } from "../types";

export function useFormEditor() {
  const formService = makeFormService();
  const [showPreview, setShowPreview] = useState(false);
  const navigate = useNavigate();

  const methods = useForm<z.input<typeof formBuilderSchema>, unknown, FormBuilderSchemaType>({
    mode: 'onSubmit',
    resolver: zodResolver(formBuilderSchema),
    defaultValues: {
      fields: []
    }
  });
  const blockerFn = useCallback<BlockerFunction>(({ currentLocation, nextLocation }) => {
    return currentLocation.pathname !== nextLocation.pathname && methods.formState.isDirty
  }, [methods.formState.isDirty]);
  const blocker = useBlocker(blockerFn)
  const { fields, append, remove, move } = useFieldArray({
    control: methods.control,
    name: 'fields',
    keyName: '_rhfId'
  });

  useEffect(() => {
    if (!methods.formState.isSubmitSuccessful) return;
    navigate(href('/'));
  }, [methods.formState.isSubmitSuccessful])

  const handlePreview = async () => {
    if (showPreview) return setShowPreview(false);
    const isValid = await methods.trigger();
    if (isValid) {
      return setShowPreview(true);
    }
    setShowPreview(false)
  }

  const handleAddItem = (data?: IFormField) => {
    console.log(data)
    if (data) {
      return append(data);
    }
    append({ type: 'NO_SELECTION', id: crypto.randomUUID(), order: fields.length + 1 });
  }

  const handleSubmit = methods.handleSubmit(async formData => {
    try {
      const data = await formService.create(formData as ICreateFormInput);
      toast.add({
        title: 'Form created',
        type: 'success',
        description: `Form code: ${data.code}`,
        timeout: 2000,
      });
      methods.reset();
    } catch (err) {
      if (err instanceof Error) {
        toast.add({
          title: 'An error has occurred',
          type: 'error',
          description: err.message,
          timeout: 2000,
        })
      }
    }
  })

  return {
    formMethods: methods,
    editor: { remove, move, add: handleAddItem, togglePreview: handlePreview, isPreview: showPreview, fields, submit: handleSubmit },
    blocker
  }
}