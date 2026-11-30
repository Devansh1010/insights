import { getTags } from "@/services/series.service";
import { useQuery } from "@tanstack/react-query"


export const useTags = () => {

    const { data: Tags, isPending: isTagPendding, error: tagsError, refetch: tagsRefetch  } = useQuery({
        queryKey: ['tags'],
        queryFn: () => getTags(),
        staleTime: 1000 * 60 * 5,
    });

    return {
        Tags,
        isTagPendding,
        tagsError,
        tagsRefetch
    }
}