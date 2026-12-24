// import { zodResolver } from '@hookform/resolvers/zod'
// import { PlayCircle, Plus, RefreshCcw, Trash } from 'lucide-react'
// import { Reorder, useDragControls } from 'motion/react'
// import { useState } from 'react'
// import { FormProvider, useFieldArray, useForm, type FieldError } from 'react-hook-form'
// import type z from 'zod'
// import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/Accordion'
// import { Badge } from './components/ui/Badge'
// import { Button } from './components/ui/Button'
// import { HoverCard, HoverCardContent, HoverCardTrigger } from './components/ui/HoverCard'
// import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './components/ui/Sheet'
// import { FieldBuilder } from './features/formBuilder/FieldBuilder'
// import { FormPreview } from './features/formBuilder/FormPreview'
// import { formBuilderSchema } from './features/formBuilder/definitions'
// import { type FormBuilderSchemaType } from './features/formBuilder/types'

import HomePage from "./pages/HomePage"

// function App() {
//   const [showPreview, setShowPreview] = useState(false);
//   const controls = useDragControls()
//   const methods = useForm<z.input<typeof formBuilderSchema>,
//     any,
//     FormBuilderSchemaType>({
//       mode: 'onChange',
//       resolver: zodResolver(formBuilderSchema)
//     });

//   const { fields, append, remove } = useFieldArray({
//     control: methods.control,
//     name: 'fields',
//     keyName: '_rhfId'
//   });

//   const handlePreview = async (isSetOpen: boolean) => {
//     if (!isSetOpen) return setShowPreview(false);
//     const isValid = await methods.trigger();
//     if (isValid) {
//       return setShowPreview(true);
//     }
//     setShowPreview(false)
//   }

//   const handleAddItem = () => {
//     append({ type: 'NO_SELECTION', id: crypto.randomUUID(), order: fields.length + 1 })
//   }

//   return (
//     <div className='w-screen h-screen flex flex-col flex-1 justify-between'>
//       <header className='px-8 py-4 justify-end flex'>
//         <Sheet modal="trap-focus" open={showPreview} onOpenChange={handlePreview}>
//           <SheetTrigger disabled={fields.length === 0}
//             render={<Button
//               disabled={fields.length === 0}
//               variant='secondary'
//               title="Preview"
//             >
//               <PlayCircle className='size-6' />
//             </Button>
//             }
//           />

//           <SheetContent>
//             <SheetHeader>
//               <SheetTitle>Form preview</SheetTitle>
//               <SheetDescription>
//                 Take a close look on how the form will be seen when submitted!
//               </SheetDescription>
//             </SheetHeader>
//             <FormPreview
//               fields={methods.getValues('fields') as any}
//               onSubmit={console.log}
//             />
//           </SheetContent>
//         </Sheet>
//         <Button disabled={fields.length === 0}
//           variant='secondary' title="Reset form" onClick={() => methods.reset()}>
//           <RefreshCcw className='size-6' />
//         </Button>
//       </header>
//       <FormProvider {...methods}>
//         <form className='my-4 px-4 overflow-y-auto flex flex-1 scrollbar-gutter-stable scrollbar-thin flex-col'>
//           <Reorder.Group values={fields} onReorder={(item) => console.log(item)} >
//             <Accordion className={"w-full"} >
//               {fields.map((field, index) => {
//                 return <Reorder.Item
//                   value={field}
//                   key={field._rhfId}
//                   dragListener={false}
//                   dragControls={controls}>

//                   <AccordionItem value={field._rhfId}>
//                     <div className='flex flex-1 items-center [&>h3]:flex-1'>
//                       <div onPointerDown={(e) => controls.start(e)}>DRAG</div>
//                       <AccordionTrigger className={'flex-1 justify-between items-center'}>
//                         <span className='flex-1 px-0'>{methods.watch(`fields.${index}.title`) || 'Select your component'}</span>
//                         {Object.keys(methods.formState.errors.fields?.[index] ?? {}).length > 0 && <HoverCard>
//                           <HoverCardTrigger onClick={(e) => e.stopPropagation()} className={'px-4'}>
//                             <Badge variant={'destructive'}>Error</Badge>
//                           </HoverCardTrigger>
//                           <HoverCardContent onClick={(e) => e.stopPropagation()}>
//                             <ul>
//                               {Object.values(methods.formState.errors.fields?.[index] ?? {}).map((item) => {
//                                 console.log(item)
//                                 return <li className='font-sm text-red-600'>{(item as FieldError)?.message}</li>
//                               })}
//                             </ul>
//                           </HoverCardContent>
//                         </HoverCard>}
//                       </AccordionTrigger>
//                       <Button className='size-6 flex-0' variant={'destructive'}
//                         onClick={(e) => {
//                           e.stopPropagation();
//                           remove(index)
//                         }}
//                       >
//                         <Trash />
//                       </Button>
//                     </div>
//                     <AccordionContent className={''}>
//                       <FieldBuilder path={`fields.${index}`} />
//                     </AccordionContent>
//                   </AccordionItem>
//                 </Reorder.Item>
//               })}
//             </Accordion>
//           </Reorder.Group>

//         </form>
//         <Button className='self-center mb-10' variant='outline' onClick={handleAddItem}>
//           <Plus className='size-6' />
//           Add item
//         </Button>
//       </FormProvider>


//     </div >
//   )
// }

// export default App



function App() {
  return <HomePage />

}

export default App
