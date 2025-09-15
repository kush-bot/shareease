import React,{useEffect} from 'react'
import google from '../../../public/google.png'
import facebook from "../../../public/face.png"


const Login=()=>{

    useEffect(()=>{
        document.title="Login"
    },[])
    return(
        <div className="w-full h-screen flex  justify-center bg-[#fafdff] items-center gap-y-2 flex-col">
            <div className="google w-70 h-12 border bg-white border-gray-600 rounded-3xl flex flex-row justify-center items-center">
                <span className="flex flex-row gap-x-2 "><img src={google}  className="h-6 object-conatin"/> <span>Login with</span><span className="font-semibold">Google</span> </span>
            </div>
            <span className="text-black font-medium">or</span>
         
            <div className="facebook w-70 h-12 border bg-[#1877F2] border-gray-600 rounded-3xl flex justify-center items-center">
            <span className="flex flex-row gap-x-2 text-white "><img src={facebook}  className="h-6 object-conatin "/> <span>Login with</span><span className="font-semibold">Facebook</span> </span>
            </div>

        </div>
    )
}

export default Login;