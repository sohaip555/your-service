

import { Plus } from 'lucide-react'
import { Button } from "./ui/button"
import type React from "react"


type Props = React.ComponentProps<typeof Button> & { label?: string }

export function MyButton({ label = "اعرض خدمة", className, ...props }: Props) {
    console.log({...props})
    return (
        <Button className={`gap-1 text-sm gap ${className ?? ""}`} {...props}>
            <Plus className="h-4 w-4" />
            {label}
        </Button>
    )
}

export default MyButton;








