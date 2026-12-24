import { Button } from "@/components/ui/Button";
import { ArrowLeft } from "lucide-react";
import { href, Link } from "react-router";

export default function NotFoundPage() {
  return (
    <div className="mx-auto my-40 flex flex-col gap-2 items-center">
      <span className="text-7xl font-black text-transparent bg-clip-text bg-linear-to-l from-red-400 via-red-700 to-red-400 selection:text-red-500">NOT FOUND</span>
      <small className="font-medium text-sm text-black">Looks like this page hasn't been developed yet...</small>
      <Link to={href('/')}>
        <Button size={'lg'}>
          <ArrowLeft className="size-4" />
          Go back to homepage
        </Button>
      </Link>
    </div>
  )
}