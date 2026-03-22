import { useState } from "react";
import Input from "./components/Input";
import List from "./components/List";

import { initialItems } from "./data.js";


import useDebounce from "./hooks/use-debounce";
import useTextFilter from "./hooks/use-text-filter";

function App() {
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 300);

  const filteredItems = useTextFilter(
    initialItems,
    debouncedSearch,
    (item) => item.name
  );

  return (
    <>
      <Input value={search} onChange={setSearch} />
      <List data={filteredItems} />
    </>
  );
}

export default App;
