import { useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { Download } from 'lucide-react';
import { LockKeyhole, Timer } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {
    const navigate=useNavigate();

    useEffect(() => {
        document.title = "Dashboard"
    }, [])
    return (
        <div className='bg-white  h-[100vh] flex items-center'>

            <div className=' '>
                <div className='w-full h-80 flex flex-row items-center justify-center gap-x-20 mt-20'>
                    <div className='upload w-80 h-70 border rounded-lg flex flex-col top-0 items-center justify-center border-gray-300'>
                        <div className='w-16 h-16 flex  justify-center border items-center border-gray-700 rounded-full bg-gray-700'>
                            <ArrowUp className='text-white ' />
                        </div>
                        <p className='text-xl text-gray-950 mt-5 '>Upload File</p>
                        <div className='flex justify-center items-center px-4'>
                            <p className='text-center m-3 text-gray-700 leading-relaxed'>Upload a file and get a temporary shareable link that expired after time limit</p>
                        </div>
                        <div className='w-[60%] h-[15%] flex justify-center items-center  bg-gray-900 rounded-md'>
                            <button 
                            onClick={()=>navigate('/upload')}
                            className='w-full text-white hover:cursor-pointer'>Upload a file</button>
                        </div>
                    </div>

                    <div className='download w-80 h-70 border rounded-lg flex flex-col top-0 items-center justify-center border-gray-300'>
                        <div className='w-[20%] h-[20%] flex  justify-center border items-center border-gray-700 rounded-full bg-gray-700'>
                            <Download className='text-white' />
                        </div>
                        <p className='text-xl text-gray-950 mt-5' >Download File</p>
                        <div className='flex just    </div>ify-center items-center px-4'>
                            <p className='text-center m-3 text-gray-700 leading-relaxed'>
                                Paste your temporary link to download.<br />

                            </p>
                        </div>
                        <div className='w-[60%] h-[15%] flex justify-center mt-5 items-center  bg-gray-900 rounded-md'>
                            <button className='w-full text-white hover:cursor-pointer'>Download File</button>
                        </div>
                    </div>
                </div>



                {/* <div className='  flex flex-row items-center mt-10 justify-center gap-x-20'>
                    <div className='secure w-[20%] h-[30%] p-10 flex flex-col  justify-center items-center border border-amber-950'>
                        <div className='w-[50%] h-screen lex justify-center rounded-full items-center bg-gray-400'>
                            <LockKeyhole />

                        </div>
                        <p>Secure Sharing</p>
                    </div>
                    <div className=' w-[20%] p-10 flex justify-center items-center border border-amber-950'>
                        koacndo
                    </div>
                </div> */}

                <div className="flex flex-row justify-center items-start gap-20 mt-10">
                    {/* Card 1 */}
                    <div className="w-60 flex flex-col items-center gap-3 text-center">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-500">
                            <LockKeyhole />
                        </div>
                        <p className="text-xl font-semibold">Secure Sharing</p>
                        <p className="text-sm text-gray-700">
                            End-to-End Encryption for all your files
                        </p>
                    </div>

                    {/* Card 2 */}
                    <div className="w-60 flex flex-col items-center gap-3 text-center">
                        <div className="w-16 h-16 flex items-center justify-center rounded-full bg-gray-500">
                            <Timer />
                        </div>
                        <p className="text-xl font-semibold">Auto Expiry</p>
                        <p className="text-sm text-gray-700">
                            Links automatically expire after a time limit
                        </p>
                    </div>
                </div>



            </div>

        </div>



    )
}

export default Dashboard;