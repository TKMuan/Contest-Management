import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { areaApi, memberApi, membershipApi } from "./member_api";
import type { 
    AreaCreate,
    AreaUpdate,
    AreaListParams, 
    MemberCreate,
    MemberUpdate,
    MemberListParams, 
    MembershipCreate,
    MembershipUpdate,
    MembershipListParams, 
} from "#/types/member";

//keys

export const AreaKeys = {
    all: ['areas'] as const,
    lists: () => [...AreaKeys.all, 'list'] as const,
    list: (params: object) => [...AreaKeys.lists(), params],
    details: () => [...AreaKeys.all, 'detail'] as const,
    detail: (id: string) => [...AreaKeys.details(), id] as const
}

export const MembershipKeys = {
    all: ['memberships'] as const,
    lists: () => [...MembershipKeys.all, 'list'] as const,
    list: (params: object) => [...MembershipKeys.lists(), params],
    details: () => [...MembershipKeys.all, 'detail'] as const,
    detail: (id: string) => [...MembershipKeys.details(), id] as const
}

export const MemberKeys = {
    all: ['member'] as const,
    lists: () => [...MemberKeys.all, 'list'] as const,
    list: (params: object) => [...MemberKeys.lists(), params],
    details: () => [...MemberKeys.all, 'detail'] as const,
    detail: (id: string) => [...MemberKeys.details(), id] as const
}

//queries

export const useAreaHooks = {
    useDetailOptions: (id: string) => {
        return {
            queryKey: AreaKeys.detail(id),
            queryFn: () => areaApi.retrieve(id),
            enabled: !!id
        }
    },
    useDetail: (id: string) => {
        return useQuery(useAreaHooks.useDetailOptions(id))
    },

    useListOptions: (params: AreaListParams) => {
        return {
            queryKey: AreaKeys.list(params),
            queryFn: () => areaApi.retrieve_list(params)
        }
    },
    useList: (params: AreaListParams) => {
        return useQuery(useAreaHooks.useListOptions(params))
    },

    useCreate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: AreaCreate) => areaApi.create(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: AreaKeys.lists()
                })
            }
        })
    },

    useUpdate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: AreaUpdate) => areaApi.update(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: AreaKeys.lists()
                })
                await queryClient.invalidateQueries({
                    queryKey: AreaKeys.details()
                })
            }
        })
    }, 

    useDelete: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (name: string) => areaApi.delete(name),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: AreaKeys.lists()
                })
                await queryClient.invalidateQueries({
                    queryKey: AreaKeys.details()
                })
            }
        })
    }
}

export const useMembershipHooks = {
    useDetailOptions: (id: string) => {
        return {
            queryKey: MembershipKeys.detail(id),
            queryFn: () => membershipApi.retrieve(id),
            enabled: !!id
        }
    },
    useDetail: (id: string) => {
        return useQuery(useMembershipHooks.useDetailOptions(id))
    },

    useListOptions: (params: MembershipListParams) => {
        return {
            queryKey: MembershipKeys.list(params),
            queryFn: () => membershipApi.retrieve_list(params)
        }
    },
    useList: (params: MembershipListParams) => {
        return useQuery(useMembershipHooks.useListOptions(params))
    },

    useCreate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: MembershipCreate) => membershipApi.create(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MembershipKeys.lists()
                })
            }
        })
    },

    useUpdate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: MembershipUpdate) => membershipApi.update(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MembershipKeys.details()
                })
                await queryClient.invalidateQueries({
                    queryKey: MembershipKeys.lists()
                })
            }
        })
    },

    useDelete: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (name: string) => membershipApi.delete(name),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MembershipKeys.details()
                })
                await queryClient.invalidateQueries({
                    queryKey: MembershipKeys.lists()
                })
            }
        })
    }
}

export const useMemberHooks = {
    useDetailOptions: (name: string) => {
        return{
            queryKey: MemberKeys.detail(name),
            queryFn: () => memberApi.retrieve(name),
            enabled: !!name
        }
    },
    useDetail: (name: string) => {
        return useQuery(useMemberHooks.useDetailOptions(name))
    },
    useListOptions: (params: MemberListParams) => {
        return {
            queryKey: MemberKeys.list(params),
            queryFn: () => memberApi.retrieve_list(params),
        }
    },
    useList: (params: MemberListParams) => {
        return useQuery(useMemberHooks.useListOptions(params))
    },

    useCreate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: MemberCreate) => memberApi.create(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MemberKeys.lists()
                })
            }
        })
    },

    useUpdate: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (data: MemberUpdate) => memberApi.update(data),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MemberKeys.details()
                })
                await queryClient.invalidateQueries({
                    queryKey: MemberKeys.lists()
                })
            }
        })
    },

    useDelete: () => {
        const queryClient = useQueryClient()

        return useMutation({
            mutationFn: (name: string) => memberApi.delete(name),
            onSuccess: async () => {
                await queryClient.invalidateQueries({
                    queryKey: MemberKeys.lists()
                })
                await queryClient.invalidateQueries({
                    queryKey: MemberKeys.details()
                })
            }
        })

    }
}