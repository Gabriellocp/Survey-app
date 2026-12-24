import { Button } from "@/components/ui/Button";
import { ButtonGroup } from "@/components/ui/ButtonGroup";
import { Field, FieldLabel } from "@/components/ui/Field";
import { Item, ItemContent, ItemMedia, ItemTitle } from "@/components/ui/Item";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { Separator } from "@/components/ui/Separator";
import type { FieldType } from "@/types/form";
import { EyeClosed, EyeIcon, Settings2 } from "lucide-react";
import { useFormContext, useWatch } from "react-hook-form";
import { FIELD_DEFINITIONS } from "./definitions";
import { type FormBuilderSchemaType } from "./types";

interface IBuilderProps {
  path: `${keyof FormBuilderSchemaType}.${number}`
}

const Options = Object.keys(FIELD_DEFINITIONS)
  .filter(k => k !== 'NO_SELECTION') as FieldType[];

export function FieldBuilder({ path }: IBuilderProps) {
  const { setValue, control, getValues } = useFormContext<FormBuilderSchemaType>();
  const type = useWatch({ control, name: `${path}.type` });
  const definition = FIELD_DEFINITIONS[type];
  const config = useWatch({ control, name: path }) as never;
  const handleTypeSelection = <T extends FieldType>(type: T) => {
    const currentValue = getValues(path);
    const nextFieldValues = FIELD_DEFINITIONS[type];
    setValue(`${path}`, {
      ...currentValue,
      ...nextFieldValues?.defaultValue,
      type: type,
    } as FormBuilderSchemaType['fields'][number])
  }

  return (
    <div>
      <div className="sm:grid sm:grid-cols-2 sm:items-end flex flex-col gap-4">
        <Field>
          <FieldLabel className='text-sm'>Field type</FieldLabel>
          <ButtonGroup className="w-auto">
            {Options.map(opt => {
              return <Button
                key={opt}
                variant={type === opt ? 'default' : 'outline'}
                onClick={() => handleTypeSelection(opt)}
              >
                {opt.toLowerCase().replace(/^./, (char) => char.toUpperCase())}
              </Button>
            })}
          </ButtonGroup>
        </Field >
        {definition && <Popover>
          <PopoverTrigger className={'w-fit'} render={(props, state) => {
            return <Button variant={'outline'} {...props}>
              {state.open && <EyeClosed className="size-4" />}
              {!state.open && <EyeIcon className="size-4" />}
              Preview
            </Button>
          }
          }>
          </PopoverTrigger>
          <PopoverContent align="center">
            <definition.Preview
              config={config} />
          </PopoverContent>
        </Popover>
        }
      </div>
      {definition && (
        <>
          <Item>
            <ItemMedia>
              <Settings2 className="size-4" />
            </ItemMedia>
            <ItemContent>
              <ItemTitle>Configuration</ItemTitle>
            </ItemContent>
          </Item>
          <Separator className={'mb-4'}></Separator>
          <definition.Config prefix={path} />
        </>
      )}

    </div>
  )
}