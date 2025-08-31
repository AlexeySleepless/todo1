import type { ITask } from "@entities/task";
import { filtersName } from "@features/filterTasks";
import type { FiltersType } from "@features/filterTasks";
import { Box, Paper, Typography } from "@mui/material";
import { CreateTask } from "@features/createTask";
import { ControlListPanel } from "@widgets/controlListPanel";
import { TaskList } from "@widgets/taskList";
import { useState } from "react";

export function App() {

  const [tasks, setTasks] = useState<ITask[]>([]);
  const [filters, setFilters] = useState<FiltersType>(filtersName.all);

  return (
    <Box
      sx={{
        maxWidth: 900,
        margin: "0px auto",
        p: 2,
        bgcolor: "transparent",
        backgroundColor: "transparent",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 2,
      }}
    >
      <Typography variant="h4">Список задач</Typography>
      <Paper
        elevation={2}
          sx={{
              flexGrow: 1,
              borderRadius: 3,
              bgcolor: "#dbdadaff",
              overflow: "clip"
          }}
      >
        <CreateTask {...{tasks, setTasks}}/>
        <TaskList {...{tasks, setTasks, filters}}/>
        <ControlListPanel {...{tasks, setTasks, filters, setFilters}}/>
      </Paper>
    </Box>
  )
}

export default App
