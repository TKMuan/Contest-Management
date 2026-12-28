import { queryOptions } from "@tanstack/react-query"


export const createMemberProfileQueryOptions = () => {
    queryOptions({
        queryKey: ['memberProfile'],
        staleTime: 0,
        gcTime: 0
    })
}