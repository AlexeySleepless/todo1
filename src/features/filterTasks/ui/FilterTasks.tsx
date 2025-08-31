import { ToggleButton, ToggleButtonGroup } from "@mui/material"
import type { FiltersType, IFilterDescription } from "../models/types";
import { filterParity } from "../models/const";

interface IFilterTasksProps{
    filters: FiltersType,
    setFilters: (filter: FiltersType) => void
}

export const FilterTasks: React.FunctionComponent<IFilterTasksProps> = ({
    filters,
    setFilters,
}) => {
    const handleChange = (
      event: React.MouseEvent<HTMLElement>,
      filters: FiltersType|null
    ) => {
      event.preventDefault();
      if(!filters){
        return;
      }
      setFilters(filters);
    };
    const entries: [FiltersType, IFilterDescription][] 
        = Object.entries(filterParity) as [FiltersType, IFilterDescription][];
    return(
        <ToggleButtonGroup
            value={filters}
            exclusive
            onChange={handleChange}
            aria-label="Выбор"
            color="primary"
            size="small"
        >
            {entries.map(([filters, {label}])=>
               <ToggleButton value={filters} aria-label={label}>{label}</ToggleButton> 
            )}
        </ToggleButtonGroup>
    )
}