import Nav from "@/components/Nav.tsx";


function App() {

  return (
    <>
        <div className="">
            <Nav></Nav>

            <div className="conrainer mx-auto flex space-x-2 space-y-2">

                <div className="border relative order-1  m-8">
                    <div className="order-2 flex flex-col justify-center space-y-6 md:order-1">
                        <div className="space-y-2"><h1 className="text-3xl font-bold tracking-tight sm:text-5xl">استأجر
                            وقدم خدمات مصغّرة ابتداءً من 5$</h1><p
                            className="max-w-[52ch] text-muted-foreground md:text-lg">تواصل مع مستقلين موهوبين في
                            التصميم، البرمجة، الترجمة، التسويق وأكثر. تواصل، تفاوض، وسلّم بثقة.</p></div>
                        <form className="flex w-full max-w-xl items-center gap-2"><input data-slot="input"
                                                                                         className="file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive"
                                                                                         placeholder="ابحث عن الخدمات (مثل: تصميم شعار، صفحة هبوط، ترجمة عربية)"
                                                                                         aria-label="بحث عن الخدمات"
                                                                                         value=""/>
                            <button data-slot="button"
                                    className="inline-flex items-center justify-center gap-2 rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg:not([class*='size-'])]:size-4 shrink-0 [&amp;_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground shadow-xs hover:bg-primary/90 h-9 px-4 py-2 has-[&gt;svg]:px-3 whitespace-nowrap"
                                    type="submit">بحث
                            </button>
                        </form>
                        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                     stroke-linejoin="round" className="lucide lucide-shield-check h-4 w-4">
                                    <path
                                        d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path>
                                    <path d="m9 12 2 2 4-4"></path>
                                </svg>
                                سير عمل آمن
                            </div>
                            <div className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                     stroke-linejoin="round" className="lucide lucide-handshake h-4 w-4">
                                    <path d="m11 17 2 2a1 1 0 1 0 3-3"></path>
                                    <path
                                        d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4"></path>
                                    <path d="m21 3 1 11h-2"></path>
                                    <path d="M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3"></path>
                                    <path d="M3 4h8"></path>
                                </svg>
                                تواصل مباشر
                            </div>
                            <div className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24"
                                     fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                     stroke-linejoin="round" className="lucide lucide-badge-dollar-sign h-4 w-4">
                                    <path
                                        d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z"></path>
                                    <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8"></path>
                                    <path d="M12 18V6"></path>
                                </svg>
                                ابتداءً من 5$
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border relative order-1 ">
                    <img alt="استئجار وتقديم الخدمات" width="200" height="460" decoding="async" data-nimg="1"
                         className="mx-auto aspect-video w-full rounded-xl object-cover shadow-sm"

                         src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/attachments/gen-images/public/freelancers-marketplace-wE903Uls5XWA3lwtMZC9sTiOuQIr1M.png"/>
                </div>

            </div>
        </div>
    </>
  )
}

export default App
