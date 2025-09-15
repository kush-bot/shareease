import CustomTable from "./Table";
import { UploadCloud } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const Upload = () => {
    const inputref = useRef<HTMLInputElement | null>(null);
    const [fileInfo, setFileInfo] = useState<File | null>(null);
    const [fileError, setFileError] = useState<string | null>(null);
 

    const handleClick = () => {
        inputref.current?.click();
    }

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null;
        if (file) {
            setFileInfo(file);
        } else {
            setFileError("failed to get the data");
        }
    }



    return (
        <div className="w-full h-screen flex flex-col">
            <div className="w-full flex justify-center py-10  bg-white">
                {fileInfo != null ? <div className={`w-[90%] h-32 rounded-4xl flex justify-start  flex-col items-center border border-gray-400 shadow-lg `}>
                    hello
                </div> :

                    <div className={`w-[90%] h-32 rounded-4xl flex justify-center  flex-col items-center border border-gray-400 shadow-lg `}>
                        <div className="p-2 rounded-4xl bg-gray-300">
                            <UploadCloud color='blue' onClick={handleClick} className='hover:cursor-pointer' size={35} />
                        </div>
                        <p className='text-lg'>
                            <span className='text-blue-600 hover:cursor-pointer'
                                onClick={handleClick}
                            >Click here</span> to upload your file
                        </p>
                        <input type="file" ref={inputref} onChange={handleFileChange} className="hidden" />
                        <p className='text-sm text-gray-400'>
                            Supported Format: <span>JPG,SVG,PNG</span>
                        </p>
                    </div>



                }

            </div>

            <div className="flex-1 w-full flex justify-center overflow-hidden">
                <div className="w-3/4 h-full overflow-auto">
                    <CustomTable />
                </div>
            </div>
        </div>
    )
}

export default Upload;