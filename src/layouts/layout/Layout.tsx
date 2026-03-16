import { useState } from "react";
import { Header } from "../header"
import { Footer } from "../footer"
import { Products } from "../../pages/products/Products";


export const LayoutPage = () => {
    const [searchQuery, setSearchQuery] = useState('');

    return(
        <>
            <Header searchQuery={searchQuery} setSearchQuery={setSearchQuery} />
            <Products searchQuery={searchQuery} />
            <Footer /> 
        </>
    )
}
