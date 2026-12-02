function HistorialAuditoria({ logs, onLimpiar }) {
  return (
    <div>
      <h3>Historial de acciones</h3>
      {logs.length > 0 && (
        <button onClick={onLimpiar}>Limpiar historial</button>
      )}
      {logs.length === 0 ? (
        <p>Sin acciones registradas todavía.</p>
      ) : (
        <ul>
          {logs.map((item) => (
            <li key={item.id}>
              [{item.hora}] <strong>{item.actor}</strong>: {item.detalle}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default HistorialAuditoria;