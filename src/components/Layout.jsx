import './Layout.css';

export default function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <h1 className="title">
          <span className="title-emoji">🐱</span>
          Dancing Cat
          <span className="title-emoji">🎵</span>
        </h1>
        <p className="subtitle">고양이와 함께 신나는 댄스 타임!</p>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        <p>Made with <span aria-label="love">💕</span> for cats everywhere</p>
      </footer>
    </div>
  );
}
