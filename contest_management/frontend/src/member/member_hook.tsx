import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { areaApi, memberApi, membershipApi } from "./member_api";
import type { AreaListParams, MemberFilters, MemberListParams, MembershipListParams } from "#/types/member";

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
export const useAreaOptions = (id: string) => {
    return {
        queryKey: AreaKeys.detail(id),
        queryFn: () => areaApi.retrieve_area_api(id),
        enabled: !!id
    }
}

export const useArea = (id: string) => {
    return useQuery(useAreaOptions(id))
}

export const useAreasOptions = (params: AreaListParams) => {
    return {
        queryKey: AreaKeys.list(params),
        queryFn: () => areaApi.retrieve_area_list_api(params)
    }
}

export const useAreas = (params: AreaListParams) => {
    return useQuery(useAreasOptions(params))
}

export const useMembershipOptions = (id: string) => {
    return {
        queryKey: MembershipKeys.detail(id),
        queryFn: () => membershipApi.retrieve_membership_api(id),
        enabled: !!id
    }
}
export const useMembership = (id: string) => {
    return (useMembershipOptions(id))
}

export const useMembershipsOptions = (params: MembershipListParams) => {
    return {
        queryKey: MembershipKeys.list(params),
        queryFn: () => membershipApi.retrieve_membership_list_api(params)
    }
}

export const useMemberships = (params: MembershipListParams) => {
    return useQuery(useMembershipsOptions(params))
}

export const useMemberOptions = (id: string) => {
    return {
        queryKey: MemberKeys.detail(id),
        queryFn: () => memberApi.retrieve_api(id),
        enabled: !!id
    }
}

export const useMember = (id: string) => {
    return useQuery(useMemberOptions(id))
}

export const useMembersOptions = (params: MemberListParams) => {
    return {
        queryKey: MemberKeys.list(params),
        queryFn: () => memberApi.retrieve_list_api(params),
    }
}

export const useMembers = (params: MemberListParams) => {
    return useQuery(useMembersOptions(params))
}