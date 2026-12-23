export default function Header({ total, available }) {
  return (
    <header className="header">
      <h1>Library Book Manager</h1>
      <p>
        <strong>{available}</strong> of <strong>{total}</strong> books available
      </p>
    </header>
  );
}
