import { Button } from "./ui/button"


function Nav() {

    return (
        <>
            <nav className="border-b p-2 flex justify-between items-center ">
                <div className=" space-x-2 pl-5">

                    <Button className="text-sm font-bold bg-gray-950 text-white px-2 p-0 h-6 rounded">
                        اعرض خدمة
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                             className="lucide lucide-plus h-1 w-1 -m-1">
                            <path d="M5 12h14"></path>
                            <path d="M12 5v14"></path>
                        </svg>
                    </Button>

                    <Button className="text-sm font-semibold bg-white text-black border px-3 py-0 h-6 rounded">
                        <span>انشر طلبا</span>

                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                             stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
                             className="lucide lucide-megaphone h-4 w-4">
                            <path d="m3 11 18-5v12L3 14v-3z"></path>
                            <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"></path>
                        </svg>
                    </Button>
                </div>

                <div className="flex items-center space-x-2 text-sm">
                    <span className="font-bold text-m">موقعي </span>
                    <div className="bg-gray-200 rounded text-gray-200 h-5 w-5 "></div>

                </div>

            </nav>
        </>
    );
}

export default Nav;
