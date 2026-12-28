import { Loader } from "@/components/app/Loader";
import { Button } from "@/components/ui/Button";
import { Progress } from "@/components/ui/Progress";
import type { IFormSubmissionWithUser } from "@/types/submission";

interface IProps {
  submissions: IFormSubmissionWithUser[],
  loading?: boolean
}



export default function SubmissionsViewCard({ submissions, loading = false }: IProps) {
  if (loading) {
    return <div className="absolute left-1/2 -translate-1/2 top-1/2">
      <Loader />
    </div>
  }
  return submissions.map((submission, index) => {
    const countResponses = submission.fields.reduce((acc, curr) => {
      acc.total += 1;
      acc.responded += curr.value ? 1 : 0;
      return acc;
    }, { total: 0, responded: 0 })
    return (<div className="flex flex-col justify-between h-fit border-2 p-2 gap-2" key={submission.id}>
      <div className="flex flex-row items-center gap-4">
        <span className="font-medium text-lg  select-none text-orange-500">
          #{String(index + 1).padStart(3, '0')}
        </span>
        <span>{submission.userName} ({submission.userEmail})</span>
      </div>
      <div className="flex flex-row items-center px-2 gap-4">
        <Progress value={(countResponses.responded / countResponses.total) * 100} className={'flex-1'} />
        <span className="text-sm">{countResponses.responded}/{countResponses.total}</span>
      </div>
      <div className="flex items-center justify-between">
        <Button variant={'link'} >View</Button>
        <span className="text-end text-sm">Submitted at: {new Date(submission.createdAt).toLocaleString('en-US', { dateStyle: 'short' })}</span>
      </div>
    </div>)
  })

}