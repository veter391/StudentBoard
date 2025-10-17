"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/hooks/useAuth"
import { Button } from "@/components/ui/button"
import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Spinner } from "@/components/ui/spinner"
import { Menu, X, LogOut, User, Briefcase, Search } from "lucide-react"

export function Navbar() {
  const router = useRouter()
  const { user, isAuthenticated, loading, signOut } = useAuth()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isSigningOut, setIsSigningOut] = useState(false)

  const handleSignOut = async () => {
    setIsSigningOut(true)
    await signOut()
    router.push("/")
    setIsSigningOut(false)
  }

  const getInitials = () => {
    if (!user) return "?"
    const firstName = user.first_name || ""
    const lastName = user.last_name || ""
    return `${firstName.charAt(0)}${lastName.charAt(0)}`.toUpperCase()
  }

  if (loading) {
    return (
      <nav className="border-b bg-white sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center">
              <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
                <Image
                  src="/images/logo.jpg"
                  alt="StudentBoard"
                  width={120}
                  height={40}
                  className="h-8 sm:h-10 w-auto transition-transform group-hover:scale-105"
                />
                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hidden sm:block">
                  StudentBoard
                </span>
              </Link>
            </div>
            <div className="flex items-center">
              <Spinner size="sm" />
            </div>
          </div>
        </div>
      </nav>
    )
  }

  return (
    <nav className="border-b bg-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-14 sm:h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 sm:gap-3 group">
              <Image
                src="/images/logo.jpg"
                alt="StudentBoard"
                width={120}
                height={40}
                className="h-8 sm:h-10 w-auto transition-transform group-hover:scale-105"
              />
              <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent hidden sm:block">
                StudentBoard
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            <Link
              href="/opportunities"
              className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium"
            >
              Oportunidades
            </Link>
            {user?.role === "company" && (
              <Link
                href="/dashboard/company/publicar"
                className="text-sm lg:text-base text-gray-700 hover:text-primary transition-colors font-medium"
              >
                Publicar Oferta
              </Link>
            )}
            <Link
              href="/about-us"
              className="text-gray-700 hover:text-primary transition-colors"
            >
              Sobre Nosotros
            </Link>
          </div>

          {/* Desktop Auth Section */}
          <div className="hidden md:flex items-center space-x-4">
            {!isAuthenticated ? (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/auth/login">Iniciar Sesión</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/registro">Registrarse</Link>
                </Button>
              </>
            ) : (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/dashboard">
                    <Briefcase className="h-4 w-4 mr-2" />
                    Dashboard
                  </Link>
                </Button>

                <Dialog>
                  <DialogTrigger asChild>
                    <button className="flex items-center space-x-2">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback>{getInitials()}</AvatarFallback>
                      </Avatar>
                    </button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Mi Cuenta</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16">
                          <AvatarFallback className="text-lg">{getInitials()}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-semibold">
                            {user?.first_name} {user?.last_name}
                          </p>
                          <p className="text-sm text-muted-foreground">{user?.email}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Button
                          variant="outline"
                          className="w-full justify-start"
                          asChild
                        >
                          <Link href="/profile/ver">
                            <User className="h-4 w-4 mr-2" />
                            Ver Mi Perfil
                          </Link>
                        </Button>

                        {user?.role === "student" && (
                          <Button
                            variant="outline"
                            className="w-full justify-start"
                            asChild
                          >
                            <Link href="/applications">
                              <Search className="h-4 w-4 mr-2" />
                              Mis Aplicaciones
                            </Link>
                          </Button>
                        )}

                        <Button
                          variant="outline"
                          className="w-full justify-start text-destructive hover:text-destructive"
                          onClick={handleSignOut}
                          disabled={isSigningOut}
                        >
                          {isSigningOut ? (
                            <>
                              <Spinner size="sm" className="mr-2" />
                              Cerrando sesión...
                            </>
                          ) : (
                            <>
                              <LogOut className="h-4 w-4 mr-2" />
                              Cerrar Sesión
                            </>
                          )}
                        </Button>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-700 hover:text-primary"
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t py-3 space-y-2 bg-white">
            <Link
              href="/opportunities"
              className="block px-3 py-2.5 text-base text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Oportunidades
            </Link>
            {user?.role === "company" && (
              <Link
                href="/dashboard/company/publicar"
                className="block px-3 py-2.5 text-base text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all font-medium"
                onClick={() => setMobileMenuOpen(false)}
              >
                Publicar Oferta
              </Link>
            )}
            <Link
              href="/about-us"
              className="block px-3 py-2.5 text-base text-gray-700 hover:text-primary hover:bg-gray-50 rounded-lg transition-all font-medium"
              onClick={() => setMobileMenuOpen(false)}
            >
              Sobre Nosotros
            </Link>

            <div className="pt-3 mt-3 border-t space-y-2">
              {!isAuthenticated ? (
                <>
                  <Button variant="outline" className="w-full text-sm sm:text-base" asChild>
                    <Link href="/auth/login" onClick={() => setMobileMenuOpen(false)}>
                      Iniciar Sesión
                    </Link>
                  </Button>
                  <Button className="w-full text-sm sm:text-base" asChild>
                    <Link href="/auth/registro" onClick={() => setMobileMenuOpen(false)}>
                      Registrarse
                    </Link>
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="outline" className="w-full text-sm sm:text-base" asChild>
                    <Link href="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                      Dashboard
                    </Link>
                  </Button>
                  <Button variant="outline" className="w-full text-sm sm:text-base" asChild>
                    <Link href="/profile/ver" onClick={() => setMobileMenuOpen(false)}>
                      Ver Mi Perfil
                    </Link>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-sm sm:text-base text-destructive hover:text-destructive"
                    onClick={handleSignOut}
                    disabled={isSigningOut}
                  >
                    {isSigningOut ? "Cerrando sesión..." : "Cerrar Sesión"}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
