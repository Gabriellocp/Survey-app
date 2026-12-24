import { AudioRecorderBar } from "@/components/app/AudioRecorderBar";
import { Badge } from "@/components/ui/Badge";
import { Bubble, BubbleContent, BubbleGroup } from "@/components/ui/Bubble";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/Popover";
import { ScrollArea } from "@/components/ui/ScrollArea";
import type { AIRequestOutput } from "@/types/ai";
import { cn } from "cn";
import { Bot, Check, Mic, Send, Square, X } from "lucide-react";
import { useAIChat } from "./useAIChat";

interface IAIChatProps {
  onDataReceived: (data: AIRequestOutput) => Promise<void>
}

export function AIChat({ onDataReceived }: IAIChatProps) {
  const { open, handleOpen, handleSubmit, count, form, messages, scrollRef, retry, mode, audio } = useAIChat({
    onSubmit: onDataReceived
  });

  return (<Popover open={open} onOpenChange={handleOpen}>
    <PopoverTrigger className="absolute bottom-10 right-10" render={(props) => {
      return (
        <Button variant={'outline'} size={'lg'} {...props}>
          {count > 0 && <Badge className="bg-blue-500 rounded-full absolute -right-2 -top-2" >
            {count}
          </Badge>}
          <Bot className="size-6 animate-in zoom-in-50" />
        </Button>
      )
    }}>
    </PopoverTrigger>
    <PopoverContent className={'mb-2 h-120 w-80 flex flex-col'} align="end">
      <div className="flex flex-col justify-between flex-1 min-h-0">
        <ScrollArea className={'min-h-0 pr-4'}>
          <BubbleGroup >
            {messages.map(message => {
              const isAgent = message.from === 'agent';
              return <Bubble key={message.id} align={isAgent ? 'start' : 'end'} className={cn(message.isNew && 'animate-in fade-in-30')}>
                <BubbleContent className={cn('font-medium', !isAgent && 'bg-blue-600!')}>
                  <span>
                    {message.input}
                  </span>
                  {message.error && <Button variant={'link'} className={'text-red-900 ml-auto flex'}
                    onClick={() => retry(message)}
                  >send again</Button>}
                </BubbleContent>
              </Bubble>
            })}
            <div id="last-message" ref={scrollRef}></div>
          </BubbleGroup>
        </ScrollArea>
        <form className="flex gap-2 items-center mt-4" onSubmit={handleSubmit}>
          {['idle', 'typing'].includes(mode) && <Input {...form.register('message')} autoComplete="off" disabled={form.formState.isSubmitting} />}
          {mode === 'typing' && <Button size={'icon-sm'} type="submit" disabled={form.formState.isSubmitting}>
            <Send />
          </Button>}

          {['recording', 'confirmation'].includes(mode) && <AudioRecorderBar isRecording={mode === 'recording'} record={{
            timeline: audio.timeline,
            data: audio.record
          }} />}
          {['idle', 'recording'].includes(mode) && <Button
            size={'icon-sm'}
            type="button"
            onClick={audio.handleAudioRecord}
            disabled={form.formState.isSubmitting}

          >
            {mode === 'recording' && <Square />}
            {mode === 'idle' && <Mic />}
          </Button>}
          {mode === 'confirmation' && <div className="flex gap-1">
            <Button
              size={'icon-sm'}
              type="button"
              variant={'destructive'}
              onClick={audio.discard}
              disabled={form.formState.isSubmitting}

            >
              <X />
            </Button>
            <Button
              size={'icon-sm'}
              type="button"
              onClick={audio.handleAudioRecord}
              disabled={form.formState.isSubmitting}
            >
              <Check />
            </Button>

          </div>}
        </form>
      </div>
    </PopoverContent>
  </Popover>
  )
}