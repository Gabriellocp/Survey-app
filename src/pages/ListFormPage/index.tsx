import { Loader } from "@/components/app/Loader";
import { Button } from "@/components/ui/Button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/Collapsible";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "@/components/ui/Empty";
import { Item, ItemActions, ItemContent, ItemDescription, ItemGroup, ItemMedia, ItemTitle } from "@/components/ui/Item";
import { cn } from "cn";
import { Copy, Ghost } from "lucide-react";
import { href, Link } from "react-router";
import SubmissionsViewCard from "./SubmissionsViewCard";
import { useListFormPage } from "./useListFormPage";

export default function ListFormPage() {
  const { forms, handleCopyCode, lastCopiedCode, handleViewSubmissions, loadingId, isGetAllLoading } =
    useListFormPage();

  if (isGetAllLoading) {
    return <div className="m-auto">
      <Loader />
    </div>
  }
  if (!forms.length) {
    return (
      <Empty>
        <EmptyMedia className="animate-bounce">
          <Ghost />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No forms registered</EmptyTitle>
          <EmptyDescription>
            You have not created any form yet. Click below to start!
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Link to={href('/create')}>
            <Button>
              Create
            </Button>
          </Link>
        </EmptyContent>
      </Empty>
    )
  }

  return (<div className="lg:px-70">
    <ItemGroup>
      {forms.map(form => {
        return (
          <Collapsible key={form.id}>
            <Item variant={'muted'}>
              <ItemMedia>
                <Button title="Copy code" variant={'ghost'} onClick={() => handleCopyCode(form.code)}
                  disabled={lastCopiedCode === form.code}>
                  <Copy className="size-5" />
                </Button>
              </ItemMedia>
              <ItemContent>
                <ItemTitle className="relative overflow-hidden">
                  <span className="z-10 rounded-3xl p-1">{form.code}</span>
                  <span className={cn("transition-[clip-path] absolute inset-0 flex flex-1 bg-orange-500 [clip-path:inset(0%_100%_0%_0%)] ",
                    form.code === lastCopiedCode && "[clip-path:inset(0%_0%_0%_0%)] duration-300"
                  )}></span>
                </ItemTitle>
                <ItemDescription className="line-clamp-1 ">
                  {form.fields.map((field, idx) => `${++idx}. ${field.title}`).join(' - ')}
                </ItemDescription>
              </ItemContent>
              <ItemActions className="flex flex-col gap-2" >
                <CollapsibleTrigger render={(props, state) => {
                  return (
                    <>
                      <Button {...props} disabled={form.submissionCount === 0} onClick={(e) => {
                        props.onClick?.(e);
                        return state.open ? undefined : handleViewSubmissions(form.id)
                      }}>Submissions</Button>
                      <span className="tracking-wide text-md">Submissions: {form.submissionCount} </span>
                    </>
                  )
                }}>
                </CollapsibleTrigger>
              </ItemActions>
            </Item>
            <CollapsibleContent keepMounted >
              <div className="relative grid 
            md:grid-cols-3 sm:grid-cols-2 my-2 space-x-1 space-y-1 min-h-10">
                <SubmissionsViewCard submissions={form.submissions} loading={loadingId === form.id} />
              </div>
              {form.hasMore && <Button disabled={loadingId === form.id} className={'flex m-auto'} size={"sm"} onClick={() => handleViewSubmissions(form.id)}>See more</Button>}
            </CollapsibleContent>
          </Collapsible>
        )
      })}
    </ItemGroup>
  </div>)
}