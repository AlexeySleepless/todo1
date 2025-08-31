import type { ITask } from "@entities/task";
import { ClearCompletedTasks } from "@features/clearCompletedTasks";
import { FilterTasks, type FiltersType } from "@features/filterTasks";
import { Box, Typography } from "@mui/material";

interface IControlListPanelProps{
    tasks: ITask[];
    setTasks: (arg: ITask[]) => void,
    filters: FiltersType,
    setFilters: (filter: FiltersType) => void
}

export const ControlListPanel: React.FunctionComponent<IControlListPanelProps> = ({
    tasks,
    setTasks,
    filters,
    setFilters
}) => {
    return(
        <Box
          sx={{
            backgroundColor: "#fff",
            minHeight: '60px',
            position: 'sticky',
            zIndex: '100',
            bottom: 0,
            padding: 2,
            display: "flex",
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            alignItems: 'center',
            gap: 2,
            marginTop: "1px"
          }}
        >
          <Typography variant="body2" color="gray">
            Кол-во активных задач: {tasks.filter(task=>!task.completed).length}
          </Typography>
          <FilterTasks {...{filters, setFilters}}/>
          <ClearCompletedTasks {...{tasks, setTasks}}/>
        </Box>
    )
}