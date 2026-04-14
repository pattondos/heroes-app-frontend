import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import HeroStats from "@/heroes/components/HeroStats"
import SearchControls from "./ui/SearchControls"
import { CustomBreadCrumb } from "@/components/custom/CustomBreadCrumbs"

export const SearchPage = () => {
    return (
        <>
            <CustomJumbotron 
                title="Búsqueda de Súper Héroes" 
                description="Descubre, explora y administra súper héroes y villanos."
            />

            <CustomBreadCrumb 
                currentPage="Buscador de héroes"
                breadCrumbs={
                    [
                        { label: 'Home', to: '/' },
                        { label: 'Home2', to: '/' },
                        { label: 'Home3', to: '/' },
                    ]
                }
            />
            {/* Stats Dashboard */}
            <HeroStats />
            
            {/* Filter & Search  */}
            <SearchControls/>
        </>
    )
}

export default SearchPage
