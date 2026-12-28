import { AnimatedBackground } from "@/components/app/AnimatedBackground";
import { CodeForm } from "@/components/app/formBuilder/CodeForm";
import { TransparentBorderWrapper } from "@/components/TransparentBorderWrapper";
import { Button } from "@/components/ui/Button";
import { Item, ItemActions, ItemContent, ItemDescription, ItemMedia, ItemTitle } from "@/components/ui/Item";
import { Popover, PopoverContent, PopoverTitle, PopoverTrigger } from "@/components/ui/Popover";
import { Form, List, Send, SquareArrowOutUpRight } from "lucide-react";
import { href, Link } from "react-router";

export default function AuthHomePage() {
  return (
    <div>
      <AnimatedBackground />

      <div className="flex flex-col gap-8 mt-40 flex-1 items-center">

        <span className="text-2xl font-medium tracking-tight ">What do you want to do today?</span>
        <TransparentBorderWrapper className="gap-8 flex flex-col">

          <Item variant={'outline'}>
            <ItemMedia><Form className="size-6" /></ItemMedia>
            <ItemContent>
              <ItemTitle>Create</ItemTitle>
              <ItemDescription>Build a custom form based on your needs</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Link to={href('/create')}>
                <Button variant={'link'}>
                  <SquareArrowOutUpRight className="size-6" />
                </Button>
              </Link>
            </ItemActions>
          </Item>
          <Item variant={'outline'}>
            <ItemMedia><Send className="size-6" /></ItemMedia>
            <ItemContent>
              <ItemTitle>Participate</ItemTitle>
              <ItemDescription>Get the form code and submit its questions</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Popover>
                <PopoverTrigger render={(props) => {
                  return <Button variant={'link'} {...props}>
                    <SquareArrowOutUpRight className="size-6" />
                  </Button>
                }}>
                </PopoverTrigger>
                <PopoverContent>
                  <PopoverTitle>Put the form code below</PopoverTitle>
                  <CodeForm />
                </PopoverContent>
              </Popover>
            </ItemActions>
          </Item>
          <Item variant={'outline'}>
            <ItemMedia><List className="size-6" /></ItemMedia>
            <ItemContent>
              <ItemTitle>Visualize</ItemTitle>
              <ItemDescription>See what other users are submitting to each one of your forms</ItemDescription>
            </ItemContent>
            <ItemActions>
              <Link to={href('/forms')}>
                <Button variant={'link'}>
                  <SquareArrowOutUpRight className="size-6" />
                </Button>
              </Link>
            </ItemActions>
          </Item>
        </TransparentBorderWrapper>

      </div>
    </div>
  )
}