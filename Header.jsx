import './Header.css'

const Header = () => {
  const logMenu = () => {
    console.log('Нажат пункт меню')
  }

  return (
    <header className="header">
      <h2 className="header_logo">АвтоМир</h2>
      <nav className="header_nav">
        <a href="#cars" onClick={logMenu}>Каталог</a>
        <a href="#actions" onClick={logMenu}>Функции</a>
        <a href="#footer" onClick={logMenu}>Контакты</a>
      </nav>
    </header>
  )
}

export default Header
