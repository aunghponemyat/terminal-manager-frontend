import { useQuery } from "@tanstack/react-query";

import Autocomplete from "@mui/material/Autocomplete";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { projectTerminals } from "@/lib/api";
import { project } from "@/types";

type SearchBarProps = {
  onSearchChange: (searchValue: string) => void;
  searchValue: string | null;
};

const SearchBar = ({ onSearchChange, searchValue }: SearchBarProps) => {
  const { data } = useQuery<project[]>({
    queryKey: ["results"],
    queryFn: async ({ signal }) => {
      return await projectTerminals(signal as AbortSignal);
    },
  });

  const handleInputChange = (
    _: React.SyntheticEvent<Element, Event>,
    value: string
  ) => {
    onSearchChange(value);
  };

  console.log("result", data);
  if (!data) {
    return <div>Loading...</div>;
  }
  return (
    <Stack spacing={2} sx={{ width: 200 }}>
      <Autocomplete
        id="free-solo-demo"
        freeSolo
        size="small"
        options={[]}
        value={searchValue || ""}
        renderInput={(params) => (
          <TextField {...params} label="Search terminals" />
        )}
        onInputChange={handleInputChange}
      />
    </Stack>
  );
};

export default SearchBar;
