import * as React from "react";
import Header from "./header";
import Footer from "./footer";
type DasshBoardLayoutType = {
    children: React.ReactNode
}

export default function DasshBoardLayout({ children }: DasshBoardLayoutType) {
    return (
        <main>
            <Header />
            {children}
            <Footer />
        </main>
    )
}

