export interface AreaHistory {
    area_id: string,
    area_name: string,
    date: string
}
export interface MembershipHistory {
    membership_id: string,
    membership_name: string,
    date: string
}
export interface MemberType {
    name: string,
    member_name: string,
    phone?: string,
    member_area: string,
    member_membership: string,
    area_name: string,
    membership_name: string
    area_history?: AreaHistory[],
    membership_history?: MembershipHistory[]
}

export interface MemberFilters {
    member_name?: string,
    area?: string,
    membership?: string
}

export interface MemberListParams {
    fields?: string[],
    filters?: MemberFilters,
    offset?: number,
    limit?: number
}

export interface MemberCreate {
    member_name: string,
    phone?: string,
    member_area: string,
    member_membership: string
}

export interface MemberUpdate {
    name: string
    member_name?: string,
    phone?: string,
    member_area?: string,
    member_membership?: string

}

export interface AreaType {
    name: string,
    area_name: string,
    start: string,
    end: string
}

export interface AreaFilters {
    area_name?: string,
    start?: string[],
    end?: string[]
}

export interface AreaListParams {
    fields?: string[],
    filters?: AreaFilters,
    offset?: number,
    limit?: number
}

export interface AreaCreate {
    area_name: string,
    start: string,
    end: string
}

export interface AreaUpdate {
    name: string,
    area_name?: string,
    start?: string,
    end?: string
}

export interface MembershipType {
    name: string,
    membership_name: string
}

export interface MembershipCreate {
    membership_name: string
}

export interface MembershipUpdate {
    name: string
    membership_name?: string
}

export interface MembershipFilters {
    membership_name?: string
}
export interface MembershipListParams {
    fields?: string[],
    filters?: MembershipFilters,
    offset?: number,
    limit?: number
}
