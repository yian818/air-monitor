import React from 'react'
import './Layout.css'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="app-layout">
      <main className="main-content">
        {children}
      </main>
      <footer className="footer">
        <p>空气质量监测看板 © 2024 | 数据仅供参考</p>
      </footer>
    </div>
  )
}

export default Layout
