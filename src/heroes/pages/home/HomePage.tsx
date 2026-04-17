import { useSearchParams } from "react-router"
import { useMemo, use } from "react"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CustomJumbotron } from "@/components/custom/CustomJumbotron"
import { CustomBreadCrumb } from "@/components/custom/CustomBreadCrumbs"
import HeroStats from "@/heroes/components/HeroStats"
import HeroGrid from "@/heroes/components/HeroGrid"
import CustomPagination from "@/components/custom/CustomPagination"
import { useHeroSummary } from "@/heroes/hooks/useHeroSummary"
import { usePaginatedHero } from "@/heroes/hooks/usePaginatedHero"
import { FavoriteHeroContext } from "@/heroes/context/FavoriteHeroContext"


export  const HomePage = ()=> {

  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') ?? 'all';
  const page = searchParams.get('page') ?? '1';
  const limit = searchParams.get('limit') ?? '6';
  const category = searchParams.get('category') ?? 'all';

  const selectedTab = useMemo(() =>{
      const validTabs = ['all', 'favorites', 'heroes', 'villains'];

      return validTabs.includes(activeTab) ? activeTab : 'all';
  }, [activeTab])

  const { favoriteCount, favorites } = use(FavoriteHeroContext);

  const { data: heroesResponse } = usePaginatedHero(+page, +limit, category);
  const { data: summary } = useHeroSummary();

  return (
    <>
      <>
        {/* Header */}
        <CustomJumbotron 
            title="Universo de Súper Héroes" 
            description="Descubre, explora y administra súper héroes y villanos."
        />

        {/** */}
        <CustomBreadCrumb currentPage="Súper Héroes"/>

        {/* Stats Dashboard */}
        <HeroStats />

        {/* Tabs */}
        <Tabs value={selectedTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger 
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'all');
                prev.set('category', 'all');
                prev.set('page', '1');
                return prev;
              })}
              value="all"
            >
              Todos los personajes ({summary?.totalHeroes})
            </TabsTrigger>

            <TabsTrigger
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'favorites');
                return prev;
              })} 
              value="favorites" 
              className="flex items-center gap-2"
            >
              Favoritos ({favoriteCount})
            </TabsTrigger>
            <TabsTrigger
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'heroes');
                prev.set('category', 'hero');
                prev.set('page', '1');
                return prev;
              })}
              value="heroes"
            >
              Héroes ({summary?.heroCount})
            </TabsTrigger>
            <TabsTrigger 
              onClick={() => setSearchParams((prev) => {
                prev.set('tab', 'villains');
                prev.set('category', 'villain');
                prev.set('page', '1');
                return prev;
              })}
              value="villains"
            >
              Villanos ({summary?.villainCount})
            </TabsTrigger>
          </TabsList>

            {/* GRID DE TODOS */}
          <TabsContent value="all">
              <h1>Todos los personajes</h1>
              <HeroGrid heroes={heroesResponse?.heroes ?? [] }/>
          </TabsContent>

            {/* GRID SOLO FAVORITOS */}
          <TabsContent value="favorites">
              <h1>Personajes favoritos</h1>
              <HeroGrid heroes={ favorites }/>
          </TabsContent>

            {/* GRID HÉROES */}
          <TabsContent value="heroes">
              <h1>Héroes</h1>
              <HeroGrid heroes={heroesResponse?.heroes ?? [] }/>
          </TabsContent>

            {/* GRID VILLANOS */}
          <TabsContent value="villains">
              <h1>Villanos</h1>
              <HeroGrid heroes={heroesResponse?.heroes ?? [] }/>
          </TabsContent>
        </Tabs>

        {/* Pagination */}
        {
          selectedTab !== 'favorites' &&(
            <CustomPagination totalPages={heroesResponse?.pages ?? 1}/>
          )
        }

      </>
    </>
  )
}

