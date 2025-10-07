function TableHeader() {
  return (
    <thead>
      <tr>
        <th>Name</th>
        <th>URL</th>
        <th>Remove</th>
      </tr>
    </thead>
  );
}

function TableBody({ data, removeLink }) {
  return (
    <tbody>
      {data.map((row, index) => (
        <tr key={index}>
          <td>{row.name}</td>
          <td>
            <a href={row.URL}>{row.URL}</a>
          </td>
          <td>
            <button onClick={() => removeLink(index)}>Delete</button>
          </td>
        </tr>
      ))}
    </tbody>
  );
}

export default function Table({ data, removeLink }) {
  return (
    <table>
      <TableHeader />
      <TableBody data={data} removeLink={removeLink} />
    </table>
  );
}
