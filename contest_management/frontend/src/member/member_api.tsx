import api from "#/lib/apiClient"
import type { FrappeResourceResponse, FrappeMethodResponse, PagenatedResponse } from '#/types/api'
import type { 
    AreaType, 
    AreaCreate, 
    AreaUpdate, 
    AreaListParams, 
    MembershipType, 
    MembershipCreate,
    MembershipUpdate,
    MembershipListParams,
    MemberType, 
    MemberCreate, 
    MemberListParams, 
    MemberUpdate
} from "#/types/member"


export const areaApi = {
    async create(data: AreaCreate): Promise<AreaType>{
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
    async update(data: AreaUpdate): Promise<AreaType>{
        const {name, ...updatedata} = data
        const res = await api.put<FrappeResourceResponse<AreaType>>(
            `/api/resource/area/${encodeURIComponent(name)}`,
            updatedata
        )
        const ret_data = {
            name: res.data.data.name,
            area_name: res.data.data.area_name,
            start: res.data.data.start,
            end: res.data.data.end
        } as AreaType
        return ret_data 
    },
    async delete(name: string): Promise<string>{
        const res = await api.delete<FrappeResourceResponse<string>>(
            `/api/resource/area/${encodeURIComponent(name)}`,
        )

        return res.data.data
    },
    async retrieve(area_name: string): Promise<AreaType>{
        const res = await api.get<FrappeMethodResponse<AreaType>>(
            '/api/method/contest_management.api.membership_api.retrieve_area_api', {
                params: {
                    area_name: area_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_list(params: AreaListParams): Promise<PagenatedResponse<AreaType[]>>{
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
    async create(data: MembershipCreate): Promise<MembershipType>{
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
    async update(data: MembershipUpdate): Promise<MembershipType>{
        const {name, ...update } = data
        const res = await api.put<FrappeResourceResponse<MembershipType>>(
            `/api/resource/membership/${encodeURIComponent(name)}`,
            update
        )
        return res.data.data
    },

    async delete(name: string): Promise<string>{
        const res = await api.delete<FrappeResourceResponse<string>>(
            `/api/resource/membership/${encodeURIComponent(name)}`,
            )

        return res.data.data
    },
    async retrieve(membership_name: string): Promise<MembershipType>{
        const res = await api.get<FrappeMethodResponse<MembershipType>>(
            '/api/method/contest_management.api.membership_api.retrieve_membership_api', {
                params: {
                    membership_name: membership_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_list(params: MembershipListParams): Promise<PagenatedResponse<MembershipType[]>>{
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
    async create(data: MemberCreate): Promise<MemberType>{
        const res = await api.post<FrappeResourceResponse<MemberType>>(
            '/api/resource/member',
            data
        )

        //need to filter out fileds
        return res.data.data
    },

    async update(data: MemberUpdate): Promise<MemberType>{
        const {name, ...update } = data
        const res = await api.put<FrappeResourceResponse<MemberType>>(
            `/api/resource/member/${encodeURIComponent(name)}`,
            update
        )
        return res.data.data
    },

    async delete(name: string): Promise<string>{
        const res = await api.delete<FrappeResourceResponse<string>>(
            `/api/resource/member/${encodeURIComponent(name)}`,
            )

        return res.data.data
    },
    async retrieve(member_name: string): Promise<MemberType>{
        const res = await api.get<FrappeMethodResponse<MemberType>>(
            '/api/method/contest_management.api.membership_api.retrieve_member_api', {
                params: {
                    name: member_name
                }
            }
        )
        return res.data.message
    },
    async retrieve_list(params: MemberListParams): Promise<PagenatedResponse<MemberType[]>>{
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