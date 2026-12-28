import { makeFormService } from "@/api/factories/makeFormService";
import { toast } from "@/components/ui/Toast";
import type { IFormEntity } from "@/types/form";
import type { IFormSubmissionWithUser } from "@/types/submission";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useState } from "react";



interface IFormViewCard extends IFormEntity {
  submissions: IFormSubmissionWithUser[],
  hasMore: boolean
}

export function useListFormPage() {
  // const [loadingId, setLoadingId] = useState('');
  const [forms, setForms] = useState<IFormViewCard[]>([]);
  // useEffect(() => {
  //   const execute = async () => {
  //     try {
  //       const data = await makeFormService().getAll();
  //       setForms(data.map(x => ({ ...x, submissions: [], hasMore: false })))
  //     } catch (err) {

  //     }
  //   }
  //   execute();
  // }, []);
  const [lastCopiedCode, setLastCopiedCode] = useState<string | null>();
  const handleCopyCode = (code: string) => {
    navigator.clipboard.writeText(code);
    setLastCopiedCode(code);
    const id = setTimeout(() => setLastCopiedCode(null), 5000);
    toast.add({
      type: 'success',
      title: 'Copied to clipboard',
      description: 'You can share the form code with other participants',
      onClose: () => {
        clearTimeout(id);
        setLastCopiedCode((prev) => prev === code ? null : prev);
      }
    });
  }
  const _handleViewSubmissions = async (id: string) => {
    if (!id) return;
    const form = forms.find(f => f.id === id);
    if (!form) return;
    const lastItemCreatedAt = (form.submissions ?? []).at(-1)?.createdAt;
    // setLoadingId(id);
    try {

      const sub = await makeFormService().getSubmissions({
        startFrom: lastItemCreatedAt,
        limit: 1,
        id
      });
      setForms((prev) => {
        const items = prev.map(f => {
          if (f.id !== id) return f;
          return {
            ...f,
            submissions: (f.submissions ?? []).concat(...sub.responses),
            hasMore: sub.hasMore
          }
        })
        return items;
      });
    } finally {
      // setLoadingId('');
    }
  }
  const viewSubMutation = useMutation({
    mutationFn: _handleViewSubmissions
  });
  const loadingId = viewSubMutation.isPending ? viewSubMutation.variables : null;
  const { isLoading: isGetAllLoading } = useQuery({
    queryKey: ['forms', 'get', 'all'],
    queryFn: async () => {
      const data = await makeFormService().getAll();
      setForms(data.map(x => ({ ...x, submissions: [], hasMore: false })))
    },

  })
  return {
    forms,
    lastCopiedCode,
    handleCopyCode,
    handleViewSubmissions: viewSubMutation.mutateAsync,
    loadingId,
    isGetAllLoading
  }
}