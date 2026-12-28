import api from "#/lib/apiClient"
import type { FrappeResourceResponse, FrappeMethodResponse, PagenatedResponse } from '#/types/api'
import type { AreaCreate, AreaFilters, AreaListParams, AreaType, MemberCreate, MembershipType, MembershipListParams, MemberType, MemberListParams} from "#/types/member"


export const areaApi = {
    async create_area_api(data: AreaCreate): Promise<AreaType>{
        const res = await api.post<FrappeResourceResponse<AreaType>>(
            '/api/resource/area',
            data
        )
        const ret_data = {
            name: res.data.data.name,
            area_name: res.data.data.area_name,
            start: res.data.data.start,
            end: res.data.data.end
        } as AreaType
        return ret_data 
    },
    async retrieve_area_api(area_name: string): Promise<AreaType>{
        const res = await api.get<FrappeMethodResponse<AreaType>>(
            '/api/method/contest_management.api.membership_api.retrieve_area_api', {
                params: {
                    area_name: area_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_area_list_api(params: AreaListParams): Promise<PagenatedResponse<AreaType[]>>{
        const res = await api.get<FrappeMethodResponse<AreaType[]>>(
            '/api/method/contest_management.api.membership_api.retrieve_area_list_api', {
                params: {
                    fields: JSON.stringify(params.fields ?? ['*']),
                    filters: JSON.stringify(params.filters ?? {}),
                    offset: params.offset ?? 0,
                    limit: params.limit ?? 20 
                }
            }
        )

        const data = {
            data: res.data.message,
            offset: params.offset ?? 0,
            limit: params.limit ?? 20 
        }

        return data
    } 
}

export const membershipApi = {
    async create_membership_api(data: MemberCreate): Promise<MembershipType>{
        const res = await api.post<FrappeResourceResponse<MembershipType>>(
            '/api/resource/membership',
            data
        )
        const mem_data = {
            name: res.data.data.name,
            membership_name: res.data.data.membership_name
        }
        return mem_data
    },
    async retrieve_membership_api(membership_name: string): Promise<MembershipType>{
        const res = await api.get<FrappeMethodResponse<MembershipType>>(
            '/api/method/contest_management.api.membership_api.retrieve_membership_api', {
                params: {
                    membership_name: membership_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_membership_list_api(params: MembershipListParams): Promise<PagenatedResponse<MembershipType[]>>{
        const res = await api.get<FrappeMethodResponse<MembershipType[]>>(
            '/api/method/contest_management.api.membership_api.retrieve_membership_list_api', {
                params: {
                    fields: JSON.stringify(params.fields ?? ['*']),
                    filters: JSON.stringify(params.filters ?? {}),
                    offset: params.offset ?? 0,
                    limit: params.limit ?? 20 
                }
            }
        )

        const data = {
            data: res.data.message,
            offset: params.offset ?? 0,
            limit: params.limit ?? 20
        }

        return data
    } 
}

export const memberApi = {
    async create_api(data: MemberCreate): Promise<MemberType>{
        const res = await api.post<FrappeResourceResponse<MemberType>>(
            '/api/resource/member',
            data
        )

        //need to filter out fileds
        return res.data.data
    },

    async retrieve_api(member_name: string): Promise<MemberType>{
        const res = await api.get<FrappeMethodResponse<MemberType>>(
            '/api/method/contest_management.api.membership_api.retrieve_member_api', {
                params: {
                    name: member_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_list_api(params: MemberListParams): Promise<PagenatedResponse<MemberType[]>>{
        const res = await api.get<FrappeMethodResponse<PagenatedResponse<MemberType[]>>>(
            '/api/method/contest_management.api.membership_api.retrieve_member_list_api', {
                params: {
                    fields: JSON.stringify(params.fields ?? ['*']),
                    filters: JSON.stringify(params.filters ?? {}),
                    offset: params.offset ?? 0,
                    limit: params.limit ?? 20 
                }
            }
        )

        const data = res.data.message

        return data
    } 
}