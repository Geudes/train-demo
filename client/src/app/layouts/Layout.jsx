import { Link, Outlet } from 'react-router'
import './Layout.css'
import { useEffect } from 'react'
import { authStorage } from '../../features/auth/models/authStorage'
import queryClient from '../../shared/lib/api/queryClient'

function Layout() {


    useEffect(() => {
        const accessToken = authStorage.getAccess()
        const refreshToken = authStorage.getRefresh()
        const user = authStorage.getUser()

        queryClient.setQueryData(['auth'], {accessToken, refreshToken, user})
    }, [])

  return (
    <div className="wrapper">
        <header className="header">
            <nav className="header__nav nav">
                <ul className='nav__nav-list nav-list'>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/'}>Главная</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/ads'}>Объявления</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/categories'}>Категории</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/favorites'}>Избранное</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/orders'}>Заказы</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/profile'}>Профиль</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/auth/login'}>Вход</Link>
                    </li>
                    <li className='nav-list__nav-item nav-item'>
                        <Link to={'/auth/registration'}>Регистрация</Link>
                    </li>
                </ul>
            </nav>
        </header>
        <main className="main main-container">
            <Outlet />
        </main>
    </div>
  )
}

export default Layout