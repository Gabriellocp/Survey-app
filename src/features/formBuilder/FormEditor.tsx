import { AIChat } from '@/components/app/formBuilder/AIChat'
import { UnsavedChangesDialog } from '@/components/app/UnsavedChangesDialog'
import { Button } from '@/components/ui/Button'
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from '@/components/ui/Sheet'
import { Plus } from 'lucide-react'
import { FormProvider } from 'react-hook-form'
import { FormFieldItems } from './components/FormFieldItems'
import { FormHeader } from './components/FormHeader'
import { FormPreview } from './FormPreview'
import { useFormEditor } from './hooks/useFormEditor'

export function FormEditor() {
  const {
    formMethods,
    editor: {
      fields,
      add,
      remove,
      move,
      isPreview,
      togglePreview,
      submit
    },
    blocker
  } = useFormEditor()
  const { isSubmitting } = formMethods.formState;
  const disabled = fields.length === 0 || isSubmitting;
  return (
    <div className='w-full min-h-0 flex flex-col flex-1 justify-between'>
      <UnsavedChangesDialog
        title='Unsaved changes'
        description='You will lose the progress of this form'
        onContinue={() => blocker.proceed?.()}
        open={blocker.state === 'blocked'}
        onOpenChange={() => {
          if (blocker.state === 'blocked') blocker.reset?.()
        }}
      />
      <FormHeader
        onPreview={togglePreview}
        onRefresh={formMethods.reset}
        disabled={disabled}
      />
      <Sheet modal="trap-focus" open={isPreview} onOpenChange={togglePreview}>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Form preview</SheetTitle>
            <SheetDescription>
              Take a close look on how the form will be seen when submitted!
            </SheetDescription>
          </SheetHeader>
          <FormPreview
            fields={formMethods.getValues('fields') as any}
            onSubmit={console.log}
          />
        </SheetContent>
      </Sheet>

      <FormProvider {...formMethods} >
        <form
          className='py-4 lg:px-50 flex min-h-0 flex-1 flex-col justify-between'
          onSubmit={submit}
        >
          <fieldset className='flex flex-col min-h-0' disabled={disabled}>

            <FormFieldItems
              items={fields}
              onRemove={remove}
              onReorder={(newList, moved) => {
                const oldIdx = fields.findIndex(item => item._rhfId === moved._rhfId);
                const newIdx = newList.findIndex(item => item._rhfId === moved._rhfId);
                if (newIdx !== -1) {
                  move(oldIdx, newIdx)
                }
                newList.forEach((_, index) => {
                  formMethods.setValue(`fields.${index}.order`, index + 1)
                })
              }}
            />
          </fieldset>
          <div className='flex items-end justify-center gap-8  mb-8'>
            <Button type="button" variant={'secondary'} className='py-2 px-4' onClick={() => add()}>
              <Plus className='size-4' />
              Add question
            </Button>
            <Button
              disabled={disabled}
              type="submit"
              className='py-2 px-4'
              loading={formMethods.formState.isSubmitting}
            >
              Create form
            </Button>
          </div>
        </form>
      </FormProvider>

      <AIChat onDataReceived={async (data) => {
        data.data.fields.forEach(field => {
          add(field);
        })
      }} />
    </div >
  )
}

