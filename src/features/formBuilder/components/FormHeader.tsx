import { Button } from "@/components/ui/Button";
import { Separator } from "@/components/ui/Separator";
import { cn } from "cn";
import { CheckCircle2, ListRestart, PlayCircle } from "lucide-react";
import { useState, type ComponentPropsWithRef } from "react";

interface IFormHeaderProps {
  onPreview: () => void,
  onRefresh: () => void,
  disabled: boolean
}
export function FormHeader({
  onPreview,
  onRefresh,
  disabled
}: IFormHeaderProps) {
  return (
    <header>
      <div className="px-8 py-4 flex-col gap-2 flex items-center sm:flex-row sm:justify-between">
        <div className='text-2xl font-black tracking-tighter flex items-center gap-2'>
          FormBuilder
        </div>
        <div className='justify-end flex gap-2'>
          <Button
            disabled={disabled}
            className="px-4 py-2"
            variant='secondary'
            title="Preview"
            onClick={onPreview}
          >
            <PlayCircle className='size-4' />
            <span>Preview</span>
          </Button>
          <HoldActionButton
            onComplete={onRefresh}
            className={"px-4 py-2"}
            variant={'secondary'}
            disabled={disabled}

          >
            <ListRestart className='size-4' />
            <span>Reset</span>
          </HoldActionButton>
        </div>
      </div>
      <Separator />
    </header>
  )
}

interface IHoldActionButtonProps extends ComponentPropsWithRef<typeof Button> {
  onComplete: () => void
}

function HoldActionButton({
  onComplete,
  children,
  className,
  ...props
}: IHoldActionButtonProps) {
  const [resetStatus, setResetStatus] = useState<'idle' | 'reset' | 'action'>('idle');
  const handleCancel = () => {
    if (resetStatus === 'reset') return;
    setResetStatus('idle');
  }
  return (
    <Button
      className={cn(className,
        'relative overflow-hidden transition-all ease-linear',
        resetStatus === 'reset' && ' bg-green-500 disabled:opacity-100 transition-none')}
      {...props}
      title="Reset form"
      onPointerDown={() => setResetStatus('action')}
      onPointerLeave={handleCancel}
      onPointerUp={handleCancel}
      disabled={resetStatus === 'reset' || props.disabled}
    >
      {/* <div
        onTransitionEnd={() => {
          if (resetStatus === 'action') {
            onComplete();
          }
        }}
        className={cn(
          "inset-0 -z-10 bg-red-400 absolute scale-x-0 origin-left duration-200 transition-transform ",
          resetStatus === 'action' && 'scale-x-100 duration-2000 ease-linear'
        )}></div> */}
      {resetStatus === 'reset' && (
        <div className="flex flex-row gap-2 items-center justify-center animate-in slide-in-from-bottom-full duration-250 text-white">
          <CheckCircle2 />
          <span>Done</span>
        </div>
      )}
      {resetStatus !== 'reset' && (
        <>
          <div
            onTransitionEnd={() => {
              if (resetStatus === 'action') {
                setResetStatus('reset');
                onComplete();
                setTimeout(() => {
                  setResetStatus('idle');
                }, 750)
              }
            }}
            className={cn(
              `inset-0 -z-1 bg-linear-to-r from-red-400 to-red-700 absolute origin-left duration-200
              [clip-path:inset(0_100%_0_0)] transition-[clip-path]`,
              resetStatus === 'action' && '[clip-path:inset(0_0%_0_0)] duration-1000 ease-linear'
            )}>
            {/* // className={cn(
            //   `inset-0 -z-1 bg-red-300 absolute origin-left duration-200
            //   [clip-path:inset(0_100%_0_0)] transition-[clip-path,background-color]`,
            //   resetStatus === 'action' && 'bg-red-700 [clip-path:inset(0_0%_0_0)] duration-1000 ease-linear'
            // )}> */}
          </div>
          <div aria-hidden="true"
            className={cn(`flex flex-row absolute inset-0 items-center
              justify-center p-0 m-0 select-none pointer-events-none text-white gap-1.5 [clip-path:inset(0_100%_0_0)]`,
              resetStatus === 'action' && '[clip-path:inset(0_0%_0_0)] duration-1000 ease-linear')}
          >
            {children}
          </div>
          {children}
        </>
      )}


    </Button >
  )
}