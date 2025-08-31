import { Task, type ITask } from "@entities/task";
import { CompleteTask } from "@features/completeTask";
import { filterFn, type FiltersType } from "@features/filterTasks";
import { Stack } from "@mui/material";

interface ITaskListProps {
    tasks: ITask[];
    setTasks: (arg: ITask[]) => void,
    filters: FiltersType,
}

export const TaskList: React.FunctionComponent<ITaskListProps> = ({
    filters,
    tasks,
    setTasks
}) => {
    const filteredTasks = tasks.filter(filterFn(filters));
    if(!filteredTasks.length){
        return(
            <></>
        )
    }
    return(
        <Stack spacing={'1px'}>
          {filteredTasks.map((task)=>{
            const completeAction = <CompleteTask {...{task, tasks, setTasks}}/>
            return <Task
                        key={task.id}
                        task={task}
                        completeAction={completeAction}
                    />
          })}
        </Stack>
    )
}