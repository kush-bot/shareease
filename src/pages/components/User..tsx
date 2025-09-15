import { userInfo } from "os"


interface UserProps {
    username: string,
    imgUrl: string,
    mail: string
}


const User = ({ username, imgUrl, mail }: UserProps) => {
    return (
        <div className="flex  rounded-3xl items-center gap-x-3">
            <div className="w-10 rounded-lg h-5 flex  items-center ">
                <img className="rounded-lg" src={imgUrl} />
            </div>
            <div className="flex flex-col">
                <p className="font-bold ">{username}</p>
                <p className="text-sm">{mail}</p>
            </div>
        </div>
    )
}


export default User;