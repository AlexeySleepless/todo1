import type { ITask } from "@entities/task";
import { Checkbox, checkboxClasses, ListItemIcon } from "@mui/material";

interface ICompleteTaskProps {
    task: ITask;
    tasks: ITask[];
    setTasks: (arg: ITask[]) => void,
}

export const CompleteTask: React.FunctionComponent<ICompleteTaskProps> = ({
    task,
    tasks,
    setTasks
}) => {
    const {id, completed} = task;
    const checkBoxAriaLabel = completed?"Возобновить задачу":"Завершить задачу";

    const completeHandler = (
        event: React.MouseEvent<HTMLElement, MouseEvent>,
    ) => {
        event.stopPropagation();
        const newTasks = tasks.map(task =>
            task.id === id
                ? {
                      ...task,
                      completed: !task.completed,
                  }
                : task,
        );
        setTasks(newTasks);
    };

    return(
        <ListItemIcon
            sx={{
                minWidth: 60,
                minHeight: 60,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
            }}
            onClick={completeHandler}
        >
            <Checkbox
                checked={completed}
                size="large"
                aria-label={checkBoxAriaLabel}
                disableRipple
                sx={{
                    transition: 'color 0.3s ease',
                    color: completed ? '#009A63' : 'black',
                    [`&.${checkboxClasses.checked}`]: {
                        color: '#009A63',
                    },
                }}
            />
        </ListItemIcon>
    )
}