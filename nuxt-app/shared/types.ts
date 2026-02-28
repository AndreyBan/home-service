interface IResponse<T> {
    success: boolean
    error?: string
    data: T
}
interface IRespHomeList {
    address: string
    id: number
}
interface IUser {
    name: string
    lastname: string
    surname: string
    phone: string
    room: number | null
}
interface IUserCreate extends IUser {
    homeId: number | null
    password: string
}
export type {
    IUser,
    IResponse,
    IUserCreate,
    IRespHomeList
}