import { 
    NavigationMenu, 
    NavigationMenuItem, 
    NavigationMenuLink, 
    NavigationMenuList 
} from '@/components/ui/navigation-menu'
import { cn } from '@/lib/utils';

import { Link, useLocation } from 'react-router'


const CustomMenu = () => {
    const {pathname} = useLocation();

    const isActive = (path: string) =>{
        return pathname === path;
    }
    return (
        <NavigationMenu className='py-5'>
            <NavigationMenuList>

                <NavigationMenuItem>
                    <NavigationMenuLink asChild
                        className={ cn( isActive('/') && 'bg-slate-300', 'p-2 rounded-md')}
                    >
                        <Link to='/'>Inicio</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>
                
                <NavigationMenuItem>
                    <NavigationMenuLink asChild
                        className={ cn( isActive('/search') && 'bg-slate-300', 'p-2 rounded-md')}
                    >
                        <Link to='/search'>Buscar Súper Héroes</Link>
                    </NavigationMenuLink>
                </NavigationMenuItem>


            </NavigationMenuList>
        </NavigationMenu>
    )
}

export default CustomMenu
