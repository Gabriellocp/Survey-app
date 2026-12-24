import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { ScrollArea } from "@/components/ui/ScrollArea";
import { cn } from "cn";
import { ChevronDown, GripVertical } from "lucide-react";
import { Reorder, useDragControls } from "motion/react";
import { useEffect, useRef, useState, type RefObject } from "react";
import { useFormContext, useFormState, useWatch, type FieldArrayWithId } from "react-hook-form";
import { FieldBuilder } from "../FieldBuilder";
import type { FormBuilderSchemaType } from "../types";
import { FormFieldError } from "./FormFieldError";

type ItemType = FieldArrayWithId<FormBuilderSchemaType, 'fields', '_rhfId'>;

interface IFormFieldItem {
  item: ItemType,
  onRemove: () => void,
  index: number,
  constraint: RefObject<any>
}
function FormFieldItem({ item, index, constraint }: IFormFieldItem) {
  const controls = useDragControls();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { control } = useFormContext<FormBuilderSchemaType>();
  const title = useWatch({ control, name: `fields.${index}.title` });
  const { errors } = useFormState({ control, name: `fields.${index}` });
  const [draggingState, setDraggingState] = useState<boolean>(false);

  return (<Reorder.Item
    as="div"
    layout='position'
    value={item}
    dragListener={false}
    dragControls={controls}
    dragConstraints={constraint}
    dragElastic={0.1}
    layoutScroll
    data-accordion-item-id={item._rhfId}
    className={cn(draggingState && 'bg-accent z-10')}
  >
    <AccordionItem value={item._rhfId}>
      <div className='flex flex-1 items-center [&>h3]:flex-1'>
        <AccordionTrigger ref={triggerRef} className={'flex-1 justify-between items-center'}
          nativeButton={false}
          render={(props, state) => {
            return <div {...props}>
              <Button
                variant={'ghost'}
                type="button"
                className={cn('cursor-grab', draggingState && 'cursor-grabbing')}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  const isOpen = triggerRef.current?.getAttribute("aria-expanded") === "true"
                  if (isOpen) {
                    triggerRef.current?.click()
                  }
                  setDraggingState(true)
                  controls.start(e);
                }}
                onPointerUp={() => {
                  setDraggingState(false);
                  controls.stop();
                }}
              >
                <GripVertical
                  className="size-4"
                />
              </Button>
              <span className='flex-1 px-0'>{title || 'Select your component'}</span>
              <FormFieldError error={errors.fields?.at?.(index)} />
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-muted-foreground transition-transform duration-200",
                  state.open && "rotate-180"
                )}
              />
            </div>
          }}
        >

        </AccordionTrigger>

      </div>
      <AccordionContent className={'px-1'}>
        <FieldBuilder path={`fields.${index}`} />
      </AccordionContent>
    </AccordionItem>
  </Reorder.Item>
  )

}

interface IFormFieldItemsProps {
  items: ItemType[],
  onRemove: (index: number) => void,
  onReorder: (newOrder: ItemType[], moved: ItemType) => void
}
export function FormFieldItems({
  items,
  onRemove,
  onReorder
}: IFormFieldItemsProps) {
  const oldItemsCount = useRef(items.length);
  const [openItem, setOpenItem] = useState<string[]>([])
  useEffect(() => {
    if (items.length > oldItemsCount.current && items.length > 0) {
      const itemId = items.at(-1)!._rhfId;
      setOpenItem([itemId]);
      handleFocusWhenExpanded(itemId)
    }
    oldItemsCount.current = items.length;
  }, [items])
  const ref = useRef(null);
  const handleFocusWhenExpanded = (openItemId: string) => {
    if (!openItemId) return; // User collapsed the item

    // Wait one frame (or match your accordion animation duration) so the expanded height is measured
    requestAnimationFrame(() => {
      const itemEl = document.querySelector<HTMLElement>(
        `[data-accordion-item-id="${openItemId}"]`
      );
      const viewport = itemEl?.closest<HTMLElement>(
        "[data-slot=scroll-area-viewport]"
      );

      if (!itemEl || !viewport) return;

      const itemRect = itemEl.getBoundingClientRect();
      const viewportRect = viewport.getBoundingClientRect();

      // Scroll to the top of the expanded item (with 8px top padding)
      const targetScrollTop =
        viewport.scrollTop + (itemRect.top - viewportRect.top) - 8;
      viewport.scrollTo({
        top: targetScrollTop,
        behavior: "smooth",
      });
    })
  }
  return (
    <ScrollArea className={cn('h-0 p-0', items.length !== 0 && 'flex min-h-0 flex-1 flex-col pr-4')}>
      <Accordion value={openItem} onValueChange={(value) => {
        setOpenItem(value);
        handleFocusWhenExpanded(value[0])
      }}>
        <Reorder.Group values={items} onReorder={onReorder} as="div" ref={ref}>
          {items.map((item, index) => {
            return <FormFieldItem
              key={item._rhfId}
              item={item}
              onRemove={() => onRemove(index)}
              index={index}
              constraint={ref}
            />
          })}
        </Reorder.Group>
      </Accordion>
    </ScrollArea>
  )
}