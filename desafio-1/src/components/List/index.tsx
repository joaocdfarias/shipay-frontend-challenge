import type { Item } from "../../data";

interface ListProps {
  data: Item[];
}

function List({ data }: ListProps) {
  if (data.length === 0) {
    return <div>Nenhum item encontrado.</div>;
  }

  return <>
    {data.map((item) => (
      <div key={item.id}>{item.name}</div>
    ))}
  </>
}

export default List;