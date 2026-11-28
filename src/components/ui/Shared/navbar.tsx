import { NavItems } from '#/db/static-data'
import { Link, useRouterState } from '@tanstack/react-router'
import { MenuIcon } from 'lucide-react'
import { Button,buttonVariants } from '../button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '../sheet'

export const Navbar = () => {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return (
    <nav className="bg-white/10 backdrop-blur-lg p-4 sticky top-0 z-10 rounded-b-xl">
      <div className="container mx-auto flex items-center justify-between">
        <h1 className=" text-slate-200 font-bold shimmer shimmer-color-indigo-500/80 shimmer-duration-4000 shimmer-delay-500 font-caveat text-2xl md:text-3xl lg:text-4xl">
          MD.Juwel Rana{' '}
        </h1>
        <div className=" hidden md:flex items-center space-x-4 font-semibold ">
          {NavItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={` transition-colors duration-300 ${pathname === item.path ? 'text-amber-500' : 'text-white hover:text-amber-500'}`}
            >
              {item.name}
            </Link>
          ))}

          <Link to="/login"  className={`${buttonVariants({ variant: 'secondary', size: 'default' })}  font-semibold `}>
            Login
          </Link>
        </div>

        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <MenuIcon className="w-6 h-6 text-white md:hidden" />
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className='text-slate-100'>Mobile navigation</SheetTitle>
              </SheetHeader>
              <div className="flex flex-col items-center space-y-4 p-4">
                {NavItems.map((item) => (
                  <SheetClose>
                  
                    <Link
                      key={item.path}
                      to={item.path}
                      className={` transition-colors duration-300 font-semibold ${pathname === item.path ? 'text-amber-500' : ' hover:text-amber-500'}`}
                    >
                      {item.name}
                    </Link>
                  </SheetClose>
                ))}
              </div>
              <SheetFooter>
                <Button type="submit" variant={"outline"} className='text-slate-900'>Save changes</Button>
                <SheetClose asChild>
                  <Button variant="secondary">Close</Button>
                </SheetClose>
              </SheetFooter>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  )
}
