export interface FrappeResourceResponse<T>{
    data: T
}

export interface FrappeMethodResponse<T>{
    message: T
}

export interface PagenatedResponse<T>{
    data: T,
    limit: number,
    offset: number,
    nextPage?: number
}